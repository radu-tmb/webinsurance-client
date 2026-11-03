'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React from 'react';

interface HeroCardProps {
  href: string;
  title: string;
  subtitle?: string;
  ctaText?: string;
  logoSrc?: string;
  logoAlt?: string;
}

const HeroCard: React.FC<HeroCardProps> = ({
  href,
  title,
  subtitle,
  ctaText,
  logoSrc,
  logoAlt,
}) => {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push(href)}
      className="group flex h-full cursor-pointer flex-col items-center justify-center rounded-xl border border-[#1e293b] bg-white px-3 py-3 text-center text-[#1e293b] transition-colors duration-200 hover:bg-gray-200 sm:px-5 sm:py-4"
    >
      <h3 className="flex flex-wrap items-center justify-center gap-2 text-sm font-bold sm:text-base">
        <span>{title}</span>
        {logoSrc ? (
          <Image
            src={logoSrc}
            alt={logoAlt || ''}
            width={140}
            height={32}
            className="h-6 w-auto sm:h-7"
            unoptimized
          />
        ) : null}
      </h3>

      {subtitle ? (
        <p className="mt-1 text-xs text-[#1e293b]/80 sm:text-sm">{subtitle}</p>
      ) : null}

      {ctaText ? (
        <span className="mt-2 text-xs font-semibold sm:text-sm">{ctaText}</span>
      ) : null}
    </div>
  );
};

export default HeroCard;
