import type { ReactNode } from 'react';

export const renderWithHighlights = (
  text?: string | null,
  query?: string | null,
): ReactNode => {
  const safeText = text ?? '';
  const safeQuery = query ?? '';

  if (!safeQuery.trim()) return safeText;

  const regexp = new RegExp(
    `(${safeQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`,
    'ig',
  );
  const parts = safeText.split(regexp);

  return parts.map((part, index) => {
    if (part.toLowerCase() === safeQuery.toLowerCase()) {
      return (
        <mark key={`${part}-${index}`} className='mark'>
          {part}
        </mark>
      );
    }

    return part;
  });
};
