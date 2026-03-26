import { FormEvent } from 'react';

import './SearchForm.scss';
import { SearchFormProps } from './SearchForm.types';
import { Button, Input } from '../ui';

export const SearchForm = ({
  value,
  loading,
  onChange,
  onSubmit,
}: SearchFormProps) => {
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!value.trim()) return;

    await onSubmit();
  };

  return (
    <form className='search-form' onSubmit={handleSubmit}>
      <div className='search-form__row'>
        <Input
          type='email'
          placeholder='Введите email'
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        <Button type='submit' disabled={loading}>
          {loading ? 'Загрузка...' : 'Открыть ящик'}
        </Button>
      </div>
    </form>
  );
};
