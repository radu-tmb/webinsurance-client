/**
 * Cookie consent model.
 *
 * GDPR art. 6/7 and the ePrivacy directive (in Romania: Legea 506/2004 art. 4^1)
 * allow only strictly necessary cookies to be written without consent. Every
 * other category has to be off until the visitor actively turns it on, has to
 * be as easy to refuse as to accept, and has to be withdrawable later.
 *
 * This module is the single source of truth for that decision. Nothing here
 * touches React, so server code, plain scripts and components can all read the
 * same answer.
 */

export type CookieCategory = 'necessary' | 'analytics' | 'marketing';

export interface ConsentPreferences {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
}

export interface ConsentRecord {
  /** Bumped whenever the categories change, which re-asks everyone. */
  version: number;
  preferences: ConsentPreferences;
  /** ISO timestamp — the proof of consent a DPA would ask for. */
  decidedAt: string;
  expiresAt: string;
}

/**
 * Stored under a new key on purpose. The previous banner only ever recorded
 * `{ accepted: true }` from a notice that said continued browsing implies
 * acceptance — that is not valid consent for analytics or marketing, so it
 * must not be migrated into one. Everyone is asked again, once.
 */
export const CONSENT_STORAGE_KEY = 'webinsurance-cookie-consent';
export const CONSENT_VERSION = 1;

/** Six months. Re-asking yearly or sooner is the EDPB's expectation. */
const CONSENT_LIFETIME_DAYS = 182;

export const CONSENT_CHANGE_EVENT = 'webinsurance:cookie-consent-change';

export const NECESSARY_ONLY: ConsentPreferences = {
  necessary: true,
  analytics: false,
  marketing: false,
};

export const ALL_ACCEPTED: ConsentPreferences = {
  necessary: true,
  analytics: true,
  marketing: true,
};

/**
 * What each category covers, shown in the preferences panel. Kept next to the
 * model rather than in the component so the banner and the cookie policy page
 * cannot drift apart.
 */
export const CATEGORY_DETAILS: Array<{
  id: CookieCategory;
  title: string;
  description: string;
  cookies: string;
  required: boolean;
}> = [
  {
    id: 'necessary',
    title: 'Strict necesare (esențiale)',
    description:
      'Fac site-ul să funcționeze: te mențin autentificat, păstrează pașii completați într-un formular de asigurare și rețin chiar această opțiune privind cookie-urile. Fără ele nu poți emite o poliță. Nu pot fi dezactivate și nu necesită consimțământ.',
    cookies: 'access_token, pending_token, webinsurance-cookie-consent',
    required: true,
  },
  {
    id: 'analytics',
    title: 'Analiză și performanță',
    description:
      'Ne arată, în formă agregată, ce pagini sunt vizitate și unde se blochează vizitatorii, ca să putem îmbunătăți site-ul. Nu sunt folosite pentru a te identifica.',
    cookies: 'Momentan nu este activ niciun instrument de analiză.',
    required: false,
  },
  {
    id: 'marketing',
    title: 'Marketing și publicitate',
    description:
      'Permit partenerilor noștri de publicitate să măsoare campaniile și să îți afișeze reclame relevante pe alte site-uri.',
    cookies: 'Momentan nu este activ niciun instrument de marketing.',
    required: false,
  },
];

const isBrowser = (): boolean => typeof window !== 'undefined';

const normalise = (value: unknown): ConsentPreferences => {
  const source = (value ?? {}) as Partial<ConsentPreferences>;

  return {
    necessary: true,
    analytics: source.analytics === true,
    marketing: source.marketing === true,
  };
};

/**
 * Returns the stored decision, or `null` when the visitor has not decided yet,
 * the record expired, or it predates the current category list. `null` is what
 * makes the banner appear, so anything unparseable deliberately lands here
 * rather than being guessed into a consent.
 */
export const readConsent = (): ConsentRecord | null => {
  if (!isBrowser()) return null;

  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);

    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<ConsentRecord>;

    if (parsed.version !== CONSENT_VERSION) return null;
    if (!parsed.expiresAt || new Date(parsed.expiresAt) < new Date()) return null;

    return {
      version: CONSENT_VERSION,
      preferences: normalise(parsed.preferences),
      decidedAt: parsed.decidedAt ?? new Date().toISOString(),
      expiresAt: parsed.expiresAt,
    };
  } catch {
    return null;
  }
};

export const getPreferences = (): ConsentPreferences =>
  readConsent()?.preferences ?? NECESSARY_ONLY;

/**
 * The gate every optional script must pass through. Before consent exists this
 * is false for everything but `necessary`, which is the point: no analytics or
 * marketing tag may run on a first page view.
 */
export const hasConsent = (category: CookieCategory): boolean =>
  category === 'necessary' ? true : getPreferences()[category];

export const saveConsent = (preferences: ConsentPreferences): ConsentRecord => {
  const now = new Date();
  const expires = new Date(now);

  expires.setDate(expires.getDate() + CONSENT_LIFETIME_DAYS);

  const record: ConsentRecord = {
    version: CONSENT_VERSION,
    preferences: normalise(preferences),
    decidedAt: now.toISOString(),
    expiresAt: expires.toISOString(),
  };

  if (isBrowser()) {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Private browsing with storage blocked: the banner stays on screen next
      // visit, which is the safe failure — it never silently assumes consent.
    }

    window.dispatchEvent(
      new CustomEvent<ConsentRecord>(CONSENT_CHANGE_EVENT, { detail: record }),
    );
  }

  return record;
};

/** Deletes the decision itself, so the banner is shown again. */
export const resetConsent = (): void => {
  if (!isBrowser()) return;

  try {
    window.localStorage.removeItem(CONSENT_STORAGE_KEY);
  } catch {
    /* storage unavailable */
  }

  window.dispatchEvent(new CustomEvent(CONSENT_CHANGE_EVENT, { detail: null }));
};

/** Opening the preferences panel from anywhere, e.g. the footer link. */
export const OPEN_PREFERENCES_EVENT = 'webinsurance:open-cookie-preferences';

export const openCookiePreferences = (): void => {
  if (!isBrowser()) return;

  window.dispatchEvent(new CustomEvent(OPEN_PREFERENCES_EVENT));
};
