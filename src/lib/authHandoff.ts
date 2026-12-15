/**
 * Hand the signed-in marketing-site session to the chat app.
 * The token and user travel in the URL fragment so they are not sent to
 * servers or added to access logs, then the app stores them on its own origin.
 */
export function getAppBaseUrl(): string {
  return (process.env.NEXT_PUBLIC_APP_URL || 'https://app.chatr-app.online').replace(/\/+$/, '');
}

export function buildAppHandoffUrl(token: string, user: unknown): string {
  const params = new URLSearchParams();
  params.set('token', token);
  params.set('user', JSON.stringify(user));
  return `${getAppBaseUrl()}/login#${params.toString()}`;
}

export function redirectToApp(token: string, user: unknown): void {
  window.location.href = buildAppHandoffUrl(token, user);
}
