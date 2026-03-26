import { Button, Input } from '../ui';
import { MailListProps } from './MailList.types';
import { renderWithHighlights } from '../../utils/renderWithHighlights';
import './MailList.scss';

export const MailList = ({
  mails,
  selectedMailIds,
  search,
  onToggleSelected,
  onDeleteMail,
}: MailListProps) => {
  return (
    <div className='mail-list'>
      {mails.length === 0 && (
        <p className='mail-list__empty'>Писем не найдено</p>
      )}
      {mails.map((mail) => (
        <div key={mail.id} className='mail-list__item'>
          <Input
            type='checkbox'
            checked={selectedMailIds.includes(mail.id)}
            onChange={() => onToggleSelected(mail.id)}
            className='mail-list__checkbox'
          />
          <div className='mail-list__button'>
            <p className='mail-list__meta'>
              От: {mail.from || '-'} | Кому: {mail.to || '-'} | Дата:{' '}
              {mail.sentAt || '-'}
            </p>
            <p className='mail-list__subject'>
              {'Тема: '}
              {renderWithHighlights(mail.subject, search)}
            </p>
            <p className='mail-list__snippet'>
              {renderWithHighlights(mail.snippet, search)}
            </p>
          </div>
          <Button
            className='mail-list__delete'
            title='Удалить письмо'
            onClick={() => onDeleteMail(mail.id)}
          >
            ×
          </Button>
        </div>
      ))}
    </div>
  );
};
