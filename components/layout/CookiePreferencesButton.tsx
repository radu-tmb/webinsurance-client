'use client';

import { openCookiePreferences } from '@/lib/cookie-consent';

/**
 * Withdrawing consent has to be as easy as giving it (GDPR art. 7(3)), so the
 * preferences panel is reachable from every page, not only from the banner
 * that shows once. Split into its own client component so the footer around it
 * can stay a server component.
 */
const CookiePreferencesButton = ({ className }: { className?: string }) => (
  <button type="button" onClick={openCookiePreferences} className={className}>
    Preferințe cookie-uri
  </button>
);

export default CookiePreferencesButton;
