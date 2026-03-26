export interface ErrorInfo {
  code?: number;
  message?: string;
  details?: string;
}

export interface AjaxResponse<T> {
  result?: T;
  targetUrl?: string | null;
  success: boolean;
  error?: ErrorInfo | null;
  unAuthorizedRequest?: boolean;
}

export interface MailSummary {
  id: string;
  subject: string;
  from: string;
  to: string;
  sentAt: string;
  snippet: string;
}

export interface InboxEmailDto {
  read: boolean;
  fromAddress?: string;
  toAddress?: string;
  toDomain?: string;
  dateReceived?: string;
  subject?: string;
  attachments?: string;
  uid?: string;
  id?: number;
  creationTime: string;
  creatorUserId: number;
  lastModificationTime?: string;
  lastModifierUserId?: number;
}

export interface GetInboxResult {
  emails: InboxEmailDto[];
  isMyPrivate?: boolean;
  isDomainDead?: boolean;
  message?: string;
}

export interface UserLoginInfoDto {
  userName?: string;
  apiKey?: string;
  emailAddress?: string;
  id?: number;
}

export interface GetCurrentLoginInformationsOutput {
  user?: UserLoginInfoDto | null;
  tenant?: unknown;
}

export interface InboxLoadResult {
  mails: MailSummary[];
  isMyPrivate: boolean;
  isDomainDead: boolean;
  message: string;
}
