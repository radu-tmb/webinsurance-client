'use client';

import Script from 'next/script';
import { useEffect } from 'react';

import { useCookieConsent } from '@/hooks/useCookieConsent';

/**
 * The enforcement point for the consent decision.
 *
 * Today the site loads no analytics or marketing tag at all, so this renders
 * nothing. It exists so that the next person to add Google Analytics or a Meta
 * pixel wires it in here, behind the gate, instead of dropping a <Script> into
 * the layout where it would fire before the visitor has been asked — which is
 * precisely the breach the consent banner is meant to prevent.
 *
 * Set the matching environment variable to switch a tag on; it still only
 * loads once the visitor has ticked that category.
 */

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

/**
 * A tag that has already run keeps its cookies until they are deleted; letting
 * them survive a withdrawal would make the refusal cosmetic. Cookies are
 * cleared on the exact host and on the registrable domain, because analytics
 * vendors write them on either.
 */
const deleteCookies = (prefixes: string[]): void => {
  const hostParts = window.location.hostname.split('.');
  const domains = [
    window.location.hostname,
    `.${window.location.hostname}`,
    ...(hostParts.length > 1 ? [`.${hostParts.slice(-2).join('.')}`] : []),
  ];

  document.cookie.split(';').forEach(entry => {
    const name = entry.split('=')[0]?.trim();

    if (!name || !prefixes.some(prefix => name.startsWith(prefix))) return;

    domains.forEach(domain => {
      document.cookie = `${name}=; path=/; domain=${domain}; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
    });

    document.cookie = `${name}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
  });
};

const ConsentGatedScripts = () => {
  const { ready, allows } = useCookieConsent();

  const analyticsAllowed = allows('analytics');
  const marketingAllowed = allows('marketing');

  useEffect(() => {
    if (!ready || analyticsAllowed) return;

    deleteCookies(['_ga', '_gid', '_gat']);
  }, [ready, analyticsAllowed]);

  useEffect(() => {
    if (!ready || marketingAllowed) return;

    deleteCookies(['_fbp', '_fbc']);
  }, [ready, marketingAllowed]);

  // Nothing is rendered until storage has been read, so a tag can never slip
  // out during the first paint on the strength of a default.
  if (!ready) return null;

  return (
    <>
      {analyticsAllowed && GA_MEASUREMENT_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />

          <Script id="ga-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('consent', 'default', {
                ad_storage: '${marketingAllowed ? 'granted' : 'denied'}',
                ad_user_data: '${marketingAllowed ? 'granted' : 'denied'}',
                ad_personalization: '${marketingAllowed ? 'granted' : 'denied'}',
                analytics_storage: 'granted'
              });
              gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {marketingAllowed && META_PIXEL_ID && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window,document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${META_PIXEL_ID}');
            fbq('track', 'PageView');
          `}
        </Script>
      )}
    </>
  );
};

export default ConsentGatedScripts;
