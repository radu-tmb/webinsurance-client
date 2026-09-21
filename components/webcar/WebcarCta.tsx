'use client';

import { useAuth } from '@e30alex/insuretech-insurance-core-client';
import {
  ArrowTopRightOnSquareIcon,
  UserIcon,
  UserPlusIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import { ReactNode, useEffect, useState } from 'react';

import { WEBCAR_SITE_URL } from '@/helpers/constants';

type WebcarCtaProps = {
  title: string;
  note: ReactNode;
  variant?: 'light' | 'dark';
};

const accountButtonClass =
  'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-base font-semibold transition-all duration-200';

const WebcarCta = ({ title, note, variant = 'light' }: WebcarCtaProps) => {
  const { isAuthenticated } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = variant === 'dark';
  const showAccountLinks = !mounted || !isAuthenticated;

  return (
    <div className="text-center">
      <h3
        className={`text-2xl sm:text-3xl font-bold mb-6 ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}
      >
        {title}
      </h3>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        {showAccountLinks ? (
          <>
            <Link
              href="/register"
              className={`${accountButtonClass} text-primary bg-accent hover:bg-accent-light shadow-lg hover:shadow-xl hover:scale-105`}
            >
              <UserPlusIcon className="w-5 h-5" />
              Creează cont
            </Link>
            <Link
              href="/login"
              className={`${accountButtonClass} ${
                isDark
                  ? 'text-white bg-white/10 border border-white/30 hover:bg-white/20'
                  : 'text-gray-800 bg-white border border-gray-300 hover:bg-gray-50'
              }`}
            >
              <UserIcon className="w-5 h-5" />
              Intră în Cont
            </Link>
          </>
        ) : (
          <Link
            href="/politele-mele"
            className={`${accountButtonClass} text-primary bg-accent hover:bg-accent-light shadow-lg hover:shadow-xl hover:scale-105`}
          >
            <UserIcon className="w-5 h-5" />
            Intră în Cont
          </Link>
        )}

        <a
          href={WEBCAR_SITE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`${accountButtonClass} ${
            isDark
              ? 'text-white bg-white/10 border border-white/30 hover:bg-white/20'
              : 'text-blue-700 bg-blue-50 border border-blue-200 hover:bg-blue-100'
          }`}
        >
          Mergi pe site-ul WEBCAR.eu
          <ArrowTopRightOnSquareIcon className="w-5 h-5" />
        </a>
      </div>

      <p
        className={`mt-5 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto ${
          isDark ? 'text-blue-100' : 'text-gray-600'
        }`}
      >
        {note}
      </p>
    </div>
  );
};

export default WebcarCta;
