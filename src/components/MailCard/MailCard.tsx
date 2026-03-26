import { useMemo, useState } from 'react';

import { useMailboxStore } from '../../store/mailboxStore';
import { MailList } from '../MailList';
import { SearchForm } from '../SearchForm';
import { Button, Input } from '../ui';
import { searchMails } from './lib/searchMails';
import './MailCard.scss';

export const MailCard = () => {
  const {
    mailbox,
    mails,
    loading,
    error,
    selectedMailIds,
    mailBodies,
    search,
    loginAndLoadInbox,
    toggleSelected,
    removeSelected,
    deleteMail,
    setSearch,
  } = useMailboxStore();
  const [mailboxInput, setMailboxInput] = useState(mailbox);

  const filteredMails = useMemo(() => {
    return mails.filter((mail) =>
      searchMails(mail, mailBodies[mail.id] ?? '', search),
    );
  }, [mails, mailBodies, search]);

  const onSubmit = async () => {
    if (!mailboxInput.trim()) return;

    await loginAndLoadInbox(mailboxInput.trim());
  };

  return (
    <section className='mail-card'>
      <SearchForm
        value={mailboxInput}
        loading={loading}
        onChange={setMailboxInput}
        onSubmit={onSubmit}
      />

      <div className='mail-card__toolbar'>
        <Input
          type='text'
          placeholder='Поиск по теме и тексту письма'
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <Button
          type='button'
          disabled={selectedMailIds.length === 0}
          onClick={removeSelected}
        >
          Удалить выделенные ({selectedMailIds.length})
        </Button>
      </div>
      {error && <p className='mail-card__error'>{error}</p>}

      <MailList
        mails={filteredMails}
        selectedMailIds={selectedMailIds}
        search={search}
        onToggleSelected={toggleSelected}
        onDeleteMail={deleteMail}
      />
    </section>
  );
};
