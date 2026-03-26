import axios from 'axios';

import type { AjaxResponse } from '../../types/mail';

export const client = axios.create({
  baseURL: '',
  headers: { 'Content-Type': 'application/json' },
  timeout: 120_000,
});

export function getCredentials(): {
  username: string;
  password: string;
  tenancyName?: string;
} {
  const username = process.env.REACT_APP_FRAUDCAT_USERNAME;
  const password = process.env.REACT_APP_FRAUDCAT_PASSWORD;

  if (!username?.trim() || !password) throw new Error('Отсутсвуют данные');

  return {
    username: username.trim(),
    password,
  };
}

export function unwrapAjaxResponse<T>(data: AjaxResponse<T>): T {
  if (!data.success) {
    const msg = data.error?.message || 'Сервер вернул ошибку';

    throw new Error(msg);
  }

  if (data.result === undefined || data.result === null)
    throw new Error('Пустой ответ сервера');

  return data.result;
}
