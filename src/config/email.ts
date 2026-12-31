import { SITE } from './site';

// The address is split up so it is not in the page source for spam bots to collect.
// The script in BaseLayout puts it back together in the browser.
const [user, domain] = SITE.email.split('@');

export const EMAIL_LINK = { 'data-email-user': user, 'data-email-domain': domain };
export const EMAIL_TEXT = `${user} [at] ${domain}`;
