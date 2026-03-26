import type {
  GetInboxResult,
  InboxEmailDto,
  InboxLoadResult,
  MailSummary,
} from '../../types/mail';
import { formatDate } from '../../utils/formatDate';

export function mapLetterToSummary(dto: InboxEmailDto): MailSummary {
  const id =
    (dto.uid && String(dto.uid)) ||
    (dto.id !== undefined ? String(dto.id) : '');
  const subject = dto.subject?.trim() || '(без темы)';

  return {
    id,
    subject,
    from: dto.fromAddress ?? '',
    to: dto.toAddress ?? '',
    sentAt: dto.dateReceived ? formatDate(dto.dateReceived) : '',
    snippet: subject,
  };
}

export function mapInboxResult(result: GetInboxResult): InboxLoadResult {
  const raw = result.emails ?? [];
  const mails = raw.map(mapLetterToSummary).filter((el) => el.id);

  return {
    mails,
    isMyPrivate: Boolean(result.isMyPrivate),
    isDomainDead: Boolean(result.isDomainDead),
    message: result.message ?? '',
  };
}
