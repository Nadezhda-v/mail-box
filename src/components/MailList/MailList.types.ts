import { MailSummary } from '../../types/mail';

export interface MailListProps {
  mails: MailSummary[];
  selectedMailIds: string[];
  search: string;
  onToggleSelected: (mailId: string) => void;
  onDeleteMail: (mailId: string) => void;
  onOpenMail?: (mailId: string) => Promise<void>;
}
