export const parseMailbox = (
  mailbox: string,
): {
  toAddress: string;
  toDomain: string;
} => {
  const trimmed = mailbox.trim();
  const at = trimmed.lastIndexOf('@');

  if (at === -1) return { toAddress: trimmed, toDomain: '' };

  return {
    toAddress: trimmed.slice(0, at),
    toDomain: trimmed.slice(at + 1),
  };
};
