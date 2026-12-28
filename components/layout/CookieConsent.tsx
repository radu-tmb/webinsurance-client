'use client';

import { useCallback, useEffect, useState } from 'react';

import CookiePreferencesModal from '@/components/layout/CookiePreferencesModal';
import {
  ALL_ACCEPTED,
  CONSENT_CHANGE_EVENT,
  type ConsentPreferences,
  NECESSARY_ONLY,
  OPEN_PREFERENCES_EVENT,
  getPreferences,
  readConsent,
  saveConsent,
} from '@/lib/cookie-consent';

const ACCENT = '#c5a059';

const CookieConsent = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [animate, setAnimate] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [preferences, setPreferences] =
    useState<ConsentPreferences>(NECESSARY_ONLY);

  useEffect(() => {
    const sync = () => {
      const record = readConsent();

      setPreferences(getPreferences());
      setShowBanner(record === null);
      setAnimate(record === null);
    };

    sync();

    const openPreferences = () => setModalOpen(true);

    window.addEventListener(OPEN_PREFERENCES_EVENT, openPreferences);
    window.addEventListener(CONSENT_CHANGE_EVENT, sync);

    return () => {
      window.removeEventListener(OPEN_PREFERENCES_EVENT, openPreferences);
      window.removeEventListener(CONSENT_CHANGE_EVENT, sync);
    };
  }, []);

  const commit = useCallback((next: ConsentPreferences) => {
    saveConsent(next);
    setPreferences(next);
    setModalOpen(false);
    setAnimate(false);
    setTimeout(() => setShowBanner(false), 300);
  }, []);

  const acceptAll = useCallback(() => commit(ALL_ACCEPTED), [commit]);
  const rejectOptional = useCallback(() => commit(NECESSARY_ONLY), [commit]);

  return (
    <>
      {showBanner && (
        <div
          role="dialog"
          aria-live="polite"
          aria-label="Consimțământ pentru cookie-uri"
          className={`fixed bottom-0 left-0 z-50 w-full bg-gray-900 p-4 text-white shadow-lg transition-transform duration-300 ${
            animate ? 'translate-y-0' : 'translate-y-full'
          }`}
        >
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 text-center sm:gap-4 lg:flex-row lg:text-left">
            <p className="text-sm sm:text-base">
              Folosim cookie-uri strict necesare pentru ca site-ul să
              funcționeze. Cu acordul tău am folosi și cookie-uri pentru analiză
              și marketing. Poți accepta, refuza sau alege pe categorii — îți
              poți schimba oricând opțiunea.{' '}
              <a
                href="/politica-de-utilizare-cookies"
                style={{ color: ACCENT }}
                className="underline transition hover:brightness-110"
                target="_blank"
                rel="noopener noreferrer"
              >
                Politica de utilizare a cookie-urilor
              </a>
            </p>

            {/* All three actions share one row and one size. Making "Acceptă
                toate" the only easy click is exactly what the regulator reads
                as consent that was not freely given. */}
            <div className="flex w-full shrink-0 flex-col gap-2 sm:w-auto sm:flex-row">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="rounded-lg border border-gray-500 px-5 py-2 font-semibold text-white transition hover:bg-gray-800"
              >
                Personalizează
              </button>

              <button
                type="button"
                onClick={rejectOptional}
                className="rounded-lg border border-gray-500 px-5 py-2 font-semibold text-white transition hover:bg-gray-800"
              >
                Refuză opționale
              </button>

              <button
                type="button"
                onClick={acceptAll}
                style={{ backgroundColor: ACCENT }}
                className="rounded-lg px-5 py-2 font-bold text-white transition hover:brightness-110"
              >
                Acceptă toate
              </button>
            </div>
          </div>
        </div>
      )}

      <CookiePreferencesModal
        open={modalOpen}
        initial={preferences}
        onSave={commit}
        onRejectOptional={rejectOptional}
        onAcceptAll={acceptAll}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
};

export default CookieConsent;
