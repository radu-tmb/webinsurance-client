'use client';

import { useRouter } from 'next/navigation';
import React from 'react';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ForwardRefExoticComponent<
    Omit<React.SVGProps<SVGSVGElement>, 'ref'> & {
      title?: string;
      titleId?: string;
    } & React.RefAttributes<SVGSVGElement>
  >;
  baseColor: string;
  secondaryColor: string;
  buttons?: {
    link?: string;
    text?: string;
    baseColor?: string;
    secondaryColor?: string;
  }[];
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  icon,
  baseColor,
  secondaryColor,
  buttons,
}) => {
  const router = useRouter();

  const IconComponent = icon;

  const handleClick = (link?: string) => {
    if (link) {
      router.push(link);
    } else {
      window.open('https://wa.me/+40741055712', '_blank');
    }
  };

  return (
    <div className="group relative bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-700 border border-white/60 overflow-hidden transform hover:-translate-y-3 hover:scale-[1.02]">
      <div
        className={`absolute inset-0 bg-gradient-to-br from-${baseColor}-500/5 via-${secondaryColor}-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-all duration-700`}
      />

      <div
        className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-${baseColor}-500 to-${secondaryColor}-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left`}
      />

      <div className="relative p-6 h-full flex flex-col">
        <div
          className={`bg-gradient-to-br from-${baseColor}-500/10 to-${secondaryColor}-500/10 rounded-2xl p-4 w-16 h-16 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 border border-${baseColor}-200/30`}
        >
          <IconComponent
            className={`h-8 w-8 text-${baseColor}-600 group-hover:text-${baseColor}-700 transition-colors duration-300`}
          />
        </div>

        <h3
          className={`text-xl font-bold text-gray-900 mb-3 group-hover:text-${baseColor}-600 transition-colors duration-300`}
        >
          {title}
        </h3>

        <p className="text-gray-600 mb-6 leading-relaxed flex-grow text-sm">
          {description}
        </p>

        <div className="mt-auto space-y-2">
          {buttons?.length ? (
            <>
              {buttons?.map((item, index) => (
                <button
                  key={index}
                  onClick={() => handleClick(item.link)}
                  className={`w-full bg-gradient-to-r from-${item.baseColor ? item.baseColor : baseColor}-600 to-${item.secondaryColor ? item.secondaryColor : secondaryColor}-600 hover:from-${item.baseColor ? item.baseColor : baseColor}-700 hover:to-${item.secondaryColor ? item.secondaryColor : secondaryColor}-700 text-white font-semibold py-3 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl group-hover:shadow-${item.baseColor ? item.baseColor : baseColor}-500/25`}
                >
                  {item.text ? item.text : 'Cere oferta pe WhatsApp'}
                </button>
              ))}
            </>
          ) : (
            <button
              onClick={() => handleClick()}
              className={`w-full bg-gradient-to-r from-${baseColor}-600 to-${secondaryColor}-600 hover:from-${baseColor}-700 hover:to-${secondaryColor}-700 text-white font-semibold py-3 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl group-hover:shadow-${baseColor}-500/25`}
            >
              Cere oferta pe WhatsApp
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
