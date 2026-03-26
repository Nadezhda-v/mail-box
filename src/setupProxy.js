const http2 = require('http2');
const zlib = require('zlib');

const HOSTNAME = 'fraud.cat';
const FORWARD_HEADERS = ['content-type', 'authorization', 'accept-language', 'pragma', 'cache-control'];

function decompress(buf, enc) {
  return new Promise((resolve, reject) => {
    if (!enc || enc === 'identity') return resolve(buf);
    const s = enc === 'gzip' ? zlib.createGunzip()
      : enc === 'deflate' ? zlib.createInflate()
      : enc === 'br' ? zlib.createBrotliDecompress() : null;
    if (!s) return resolve(buf);
    const out = [];
    s.on('data', c => out.push(c));
    s.on('end', () => resolve(Buffer.concat(out)));
    s.on('error', () => {
      const partial = Buffer.concat(out);
      partial.length ? resolve(partial) : reject(new Error('decompress: no output'));
    });
    s.write(buf); s.end();
  });
}

function repairJson(str) {
  try { JSON.parse(str); return str; } catch (_) {}
  const matches = [...str.matchAll(/"id":(\d+)\}/g)];
  if (!matches.length) return str;
  const last = matches[matches.length - 1];
  const closing = str.slice(0, 50).includes('"result"') ? ']}}' : ']}';
  const repaired = str.slice(0, last.index + last[0].length) + closing;
  try { JSON.parse(repaired); return repaired; } catch (_) { return str; }
}

module.exports = function setupProxy(app) {
  app.use('/api', (req, res) => {
    const bodyChunks = [];
    req.on('data', c => bodyChunks.push(c));
    req.on('error', () => res.headersSent || res.status(500).end());
    req.on('end', () => {
      const reqBody = Buffer.concat(bodyChunks);
      const client = http2.connect(`https://${HOSTNAME}`);
      client.on('error', err => res.headersSent || res.status(502).json({ error: err.message }));

      const h2req = client.request({
        ':method': req.method,
        ':path': req.originalUrl,
        ':authority': HOSTNAME,
        'accept': 'application/json',
        'accept-encoding': req.originalUrl.includes('GetLetterById') ? 'identity' : 'gzip',
        'user-agent': req.headers['user-agent'] || 'Mozilla/5.0',
        ...Object.fromEntries(FORWARD_HEADERS.filter(n => req.headers[n]).map(n => [n, req.headers[n]])),
        ...(reqBody.length ? { 'content-length': String(reqBody.length) } : {}),
      }, { endStream: !reqBody.length });

      if (reqBody.length) { h2req.write(reqBody); h2req.end(); }

      let status = 502, contentType = 'application/json; charset=utf-8', encoding = '';
      const resChunks = [];
      let done = false;

      h2req.on('response', h => {
        status = Number(h[':status']) || 502;
        contentType = h['content-type'] || contentType;
        encoding = h['content-encoding'] || '';
      });
      h2req.on('data', c => resChunks.push(c));

      function finish() {
        if (done) return;
        done = true;
        clearTimeout(timer);
        client.close();
        const raw = Buffer.concat(resChunks);
        if (!raw.length) return res.status(status).end();
        decompress(raw, encoding)
          .then(buf => {
            const out = Buffer.from(repairJson(buf.toString('utf8')));
            res.status(status).set({ 'content-type': contentType, 'content-length': out.length }).end(out);
          })
          .catch(err => res.headersSent || res.status(502).json({ error: err.message }));
      }

      const timer = setTimeout(() => { h2req.destroy(); finish(); }, 8000);
      h2req.on('end', finish).on('close', finish).on('error', finish);
    });
  });
};
