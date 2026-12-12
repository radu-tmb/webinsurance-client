'use client';

import { useCallback, useEffect, useState } from 'react';

import {
  CONSENT_CHANGE_EVENT,
  type ConsentPreferences,
  type CookieCategory,
  NECESSARY_ONLY,
  getPreferences,
  openCookiePreferences,
  readConsent,
} from '@/lib/cookie-consent';

interface UseCookieConsent {
  /** `false` until the client has read storage, so SSR and the first paint agree. */
  ready: boolean;
  /** `true` when the visitor has made a choice that is still valid. */
  decided: boolean;
  preferences: ConsentPreferences;
  allows: (category: CookieCategory) => boolean;
  openPreferences: () => void;
}

/**
 * Subscribes a component to the stored decision. Everything starts from
 * "necessary only" so that a component rendering before storage is read can
 * never load a tracker on the strength of a guess.
 */
export const useCookieConsent = (): UseCookieConsent => {
  const [ready, setReady] = useState(false);
  const [decided, setDecided] = useState(false);
  const [preferences, setPreferences] =
    useState<ConsentPreferences>(NECESSARY_ONLY);

  useEffect(() => {
    const sync = () => {
      setDecided(readConsent() !== null);
      setPreferences(getPreferences());
      setReady(true);
    };

    sync();

    window.addEventListener(CONSENT_CHANGE_EVENT, sync);

    // Another tab may accept or withdraw; this one must not keep running a
    // tracker the visitor has just refused next door.
    window.addEventListener('storage', sync);

    return () => {
      window.removeEventListener(CONSENT_CHANGE_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const allows = useCallback(
    (category: CookieCategory) =>
      category === 'necessary' ? true : preferences[category],
    [preferences],
  );

  return {
    ready,
    decided,
    preferences,
    allows,
    openPreferences: openCookiePreferences,
  };
};
