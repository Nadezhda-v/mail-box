export const makeAuthConfig = (accessToken: string, apiKey: string) => {
  return {
    headers: { Authorization: `Bearer ${accessToken}` },
    params: { api_key: apiKey },
  };
};
