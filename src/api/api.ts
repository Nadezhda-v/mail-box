import type {
  AjaxResponse,
  GetCurrentLoginInformationsOutput,
  InboxLoadResult,
} from '../types/mail';
import { parseMailbox } from '../utils/parseMailbox';
import {
  client,
  getCredentials,
  makeAuthConfig,
  mapInboxResult,
  unwrapAjaxResponse,
} from './lib';
export { getAxiosErrorMessage } from '../utils/getAxiosErrorMessage';

export async function deleteLetter(
  id: string,
  accessToken: string,
  apiKey: string,
): Promise<void> {
  const { data } = await client.post<AjaxResponse<boolean>>(
    '/api/services/app/mail/DeleteLetter',
    { id },
    makeAuthConfig(accessToken, apiKey),
  );

  unwrapAjaxResponse(data);
}

export const deleteSelectedLetters = async (
  uids: string[],
  accessToken: string,
  apiKey: string,
): Promise<void> => {
  const { data } = await client.post<AjaxResponse<boolean>>(
    '/api/services/app/mail/DeleteSelectedLetters',
    { uids },
    makeAuthConfig(accessToken, apiKey),
  );

  unwrapAjaxResponse(data);
};

export const fetchCurrentLoginInformations = async (
  accessToken: string,
): Promise<GetCurrentLoginInformationsOutput> => {
  const { data } = await client.post<
    AjaxResponse<GetCurrentLoginInformationsOutput>
  >(
    '/api/services/app/session/GetCurrentLoginInformations',
    {},
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    },
  );

  return unwrapAjaxResponse(data);
};

export const authenticate = async () => {
  const creds = getCredentials();
  const { data } = await client.post<AjaxResponse<string>>('/api/Account', {
    usernameOrEmailAddress: creds.username,
    password: creds.password,
  });

  return unwrapAjaxResponse(data);
};

export const fetchInboxMessages = async (
  mailbox: string,
  accessToken: string,
  apiKey: string,
): Promise<InboxLoadResult> => {
  const { toAddress, toDomain } = parseMailbox(mailbox);

  const { data } = await client.post<any>(
    `/api/services/app/mail/GetInbox`,
    { toAddress, toDomain },
    makeAuthConfig(accessToken, apiKey),
  );

  return mapInboxResult(data.result);
};
