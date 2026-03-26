import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import {
  authenticate,
  deleteSelectedLetters,
  deleteLetter,
  fetchCurrentLoginInformations,
  fetchInboxMessages,
  getAxiosErrorMessage,
} from '../api/api';
import { MailSummary } from '../types/mail';

interface InboxMeta {
  isMyPrivate: boolean;
  isDomainDead: boolean;
  message: string;
}

interface MailboxState {
  mailbox: string;
  accessToken: string | null;
  apiKey: string | null;
  mails: MailSummary[];
  inboxMeta: InboxMeta | null;
  activeMailId: string | null;
  mailBodies: Record<string, string>;
  selectedMailIds: string[];
  deletedByMailbox: Record<string, string[]>;
  search: string;
  loading: boolean;
  error: string | null;
  setMailbox: (mailbox: string) => void;
  setSearch: (search: string) => void;
  toggleSelected: (mailId: string) => void;
  clearSelection: () => void;
  removeSelected: () => void;
  deleteMail: (mailId: string) => void;
  loginAndLoadInbox: (mailbox: string) => Promise<void>;
}

const DEFAULT_MAILBOX = 'hellomyfriend@xprojects100.com';

const removeDeleted = (
  mailbox: string,
  mails: MailSummary[],
  deletedByMailbox: Record<string, string[]>,
): MailSummary[] => {
  const deleted = new Set(deletedByMailbox[mailbox] ?? []);

  return mails.filter((mail) => !deleted.has(mail.id));
};

const markAsDeleted = (
  mailbox: string,
  ids: string[],
  deletedByMailbox: Record<string, string[]>,
): Record<string, string[]> => {
  const current = deletedByMailbox[mailbox] ?? [];
  const next = Array.from(new Set([...current, ...ids]));

  return { ...deletedByMailbox, [mailbox]: next };
};

export const useMailboxStore = create<MailboxState>()(
  persist(
    (set, get) => ({
      mailbox: DEFAULT_MAILBOX,
      accessToken: null,
      apiKey: null,
      mails: [],
      inboxMeta: null,
      activeMailId: null,
      mailBodies: {},
      selectedMailIds: [],
      deletedByMailbox: {},
      search: '',
      loading: false,
      error: null,
      setMailbox: (mailbox: string) => {
        set({ mailbox });
      },
      setSearch: (search: string) => {
        set({ search });
      },
      toggleSelected: (mailId: string) => {
        const selected = get().selectedMailIds;
        const isSelected = selected.includes(mailId);
        const selectedMailIds = isSelected
          ? selected.filter((id) => id !== mailId)
          : [...selected, mailId];

        set({ selectedMailIds });
      },
      clearSelection: () => {
        set({ selectedMailIds: [] });
      },
      removeSelected: () => {
        const {
          mailbox,
          selectedMailIds,
          deletedByMailbox,
          mails,
          accessToken,
          apiKey,
        } = get();

        if (selectedMailIds.length === 0) return;

        const selectedSet = new Set(selectedMailIds);

        set({
          deletedByMailbox: markAsDeleted(
            mailbox,
            selectedMailIds,
            deletedByMailbox,
          ),
          mails: mails.filter((mail) => !selectedSet.has(mail.id)),
          selectedMailIds: [],
          activeMailId: selectedSet.has(get().activeMailId ?? '')
            ? null
            : get().activeMailId,
        });

        if (accessToken && apiKey) {
          deleteSelectedLetters(selectedMailIds, accessToken, apiKey).catch(
            (err) => {
              console.error('Не удалось удалить письма', err);
            },
          );
        }
      },
      deleteMail: (mailId: string) => {
        const {
          mailbox,
          mails,
          deletedByMailbox,
          activeMailId,
          selectedMailIds,
          accessToken,
          apiKey,
        } = get();

        set({
          deletedByMailbox: markAsDeleted(mailbox, [mailId], deletedByMailbox),
          mails: mails.filter((el) => el.id !== mailId),
          activeMailId: activeMailId === mailId ? null : activeMailId,
          selectedMailIds: selectedMailIds.filter((id) => id !== mailId),
        });

        if (accessToken && apiKey) {
          deleteLetter(mailId, accessToken, apiKey).catch((err) => {
            console.error('Не удалось удалить письмо', err);
          });
        }
      },
      loginAndLoadInbox: async (mailbox: string) => {
        set({
          loading: true,
          error: null,
          mailbox,
          search: '',
          selectedMailIds: [],
          activeMailId: null,
          inboxMeta: null,
        });
        try {
          const token = await authenticate();

          if (!token) throw new Error('Не удалось авторизоваться');

          const session = await fetchCurrentLoginInformations(token);
          const apiKey = session.user?.apiKey || '';

          const inbox = await fetchInboxMessages(mailbox, token, apiKey);
          const { deletedByMailbox } = get();

          set({
            loading: false,
            accessToken: token,
            apiKey,
            mails: removeDeleted(mailbox, inbox.mails, deletedByMailbox),
            inboxMeta: {
              isMyPrivate: inbox.isMyPrivate,
              isDomainDead: inbox.isDomainDead,
              message: inbox.message,
            },
          });
        } catch (error) {
          set({
            loading: false,
            error: getAxiosErrorMessage(error) || 'Не удалось загрузить почту',
          });
        } finally {
          set({ loading: false });
        }
      },
    }),
    {
      name: 'mailbox-store',
      partialize: (state) => ({
        mailbox: state.mailbox,
        accessToken: state.accessToken,
        apiKey: state.apiKey,
        deletedByMailbox: state.deletedByMailbox,
      }),
    },
  ),
);
