'use client';

import { useRouter } from 'next/navigation';
import React from 'react';

interface HeroCardProps {
  href: string;
  icon: React.ForwardRefExoticComponent<
    Omit<React.SVGProps<SVGSVGElement>, 'ref'> & {
      title?: string;
      titleId?: string;
    } & React.RefAttributes<SVGSVGElement>
  >;
  title: string;
  subtitle: string;
  ctaText: string;
}

const HeroCard: React.FC<HeroCardProps> = ({
  href,
  icon,
  title,
  subtitle,
  ctaText,
}) => {
  const router = useRouter();

  const IconComponent = icon;

  const handleClick = () => {
    router.push(href);
  };

  return (
    <div
      onClick={handleClick}
      className="group relative bg-white/10 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-5 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 cursor-pointer overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute top-0 right-0 w-8 sm:w-12 h-8 sm:h-12 bg-blue-400/20 rounded-full -translate-y-4 sm:-translate-y-6 translate-x-4 sm:translate-x-6 group-hover:scale-110 transition-transform duration-500"></div>
      <div className="absolute bottom-0 left-0 w-6 sm:w-8 h-6 sm:h-8 bg-blue-400/20 rounded-full translate-y-3 sm:translate-y-4 -translate-x-3 sm:-translate-x-4 group-hover:scale-110 transition-transform duration-500"></div>

      <div className="text-center relative z-10 flex flex-col h-full">
        <IconComponent className="h-8 w-8 sm:h-10 sm:w-10 text-accent mx-auto mb-1 sm:mb-2 group-hover:text-white transition-colors" />

        <h3 className="text-xs sm:text-base font-bold text-white mb-1">
          {title}
        </h3>

        <p className="text-xs text-blue-200 mb-2 sm:mb-3 flex-grow">
          {subtitle}
        </p>

        <button className="bg-white/20 hover:bg-white/30 text-white font-semibold py-1.5 sm:py-2 px-2 sm:px-3 rounded-lg transition-all duration-200 hover:scale-105 border border-white/30 mt-auto text-xs sm:text-sm">
          {ctaText}
        </button>
      </div>
    </div>
  );
};

export default HeroCard;
