import { MailSummary } from '../../../types/mail';

export const searchMails = (
  mail: MailSummary,
  body: string,
  query: string,
): boolean => {
  const normalized = query.toLowerCase().trim();

  if (!normalized) return true;

  return (
    (mail.subject ?? '').toLowerCase().includes(normalized) ||
    body.toLowerCase().includes(normalized)
  );
};
