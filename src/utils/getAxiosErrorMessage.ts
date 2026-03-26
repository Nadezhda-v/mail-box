import axios, { AxiosError } from 'axios';

import type { AjaxResponse } from '../types/mail';

export function getAxiosErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const ax = error as AxiosError<AjaxResponse<unknown>>;
    const body = ax.response?.data;

    if (body && typeof body === 'object' && 'error' in body) {
      const e = body.error;

      if (e && typeof e === 'object' && 'message' in e) {
        const msg = (e as { message?: string }).message;

        if (msg) return msg;
      }
    }

    if (ax.message) return ax.message;
  }

  if (error instanceof Error) return error.message;

  return 'Неизвестная ошибка';
}
