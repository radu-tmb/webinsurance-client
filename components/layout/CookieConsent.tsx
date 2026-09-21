'use client';

import { useEffect, useState } from 'react';

const CookieConsent = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const consent = JSON.parse(localStorage.getItem('cookieConsent') || 'null');

    if (!consent || new Date(consent.expires) < new Date()) {
      setShowBanner(true);
      setAnimate(true);
    }
  }, []);

  const handleAccept = () => {
    const expires = new Date();

    expires.setDate(expires.getDate() + 60);

    localStorage.setItem(
      'cookieConsent',
      JSON.stringify({ accepted: true, expires: expires }),
    );

    setAnimate(false);

    setTimeout(() => setShowBanner(false), 300);
  };

  if (!showBanner) return null;

  const linkButtonColor = '#c5a059';

  return (
    <div
      className={`fixed bottom-0 left-0 w-full bg-gray-900 text-white p-4 z-50 shadow-lg transition-transform duration-300 ${
        animate ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="flex flex-col sm:flex-row justify-center items-center text-center gap-2 sm:gap-4">
        <span className="text-sm sm:text-base">
          Acest site folosește cookie-uri pentru a oferi servicii la cel mai
          înalt nivel. Continuarea utilizării site-ului implică acceptarea
          acestora.{' '}
          <a
            href="/politica-de-utilizare-cookies"
            style={{ color: linkButtonColor }}
            className="underline hover:brightness-110 transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            Politica de utilizare a cookie-urilor
          </a>
        </span>

        <button
          onClick={handleAccept}
          className="px-4 py-1 text-primary font-semibold rounded hover:brightness-110 transition-colors"
          style={{ backgroundColor: linkButtonColor }}
        >
          Accept
        </button>
      </div>
    </div>
  );
};

export default CookieConsent;
