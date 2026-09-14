'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';

const PartnerCarousel = () => {
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    let scrollPosition = 0;
    const scrollSpeed = 0.3; // Reduced for smoother movement

    const animate = () => {
      scrollPosition += scrollSpeed;

      // Reset when we've scrolled the full width of one set of partners
      const singleSetWidth = carousel.scrollWidth / 3;
      if (scrollPosition >= singleSetWidth) {
        scrollPosition = 0;
      }

      carousel.scrollLeft = scrollPosition;
    };

    const interval = setInterval(animate, 20); // 50fps for smooth animation

    return () => clearInterval(interval);
  }, []);

  const partners = [
    { name: 'Allianz', logo: '/images/partners/allianz.svg' },
    { name: 'Asirom', logo: '/images/partners/asirom.svg' },
    { name: 'Axeria', logo: '/images/partners/axeria.svg' },
    { name: 'Eurolife', logo: '/images/partners/eurolife.svg' },
    { name: 'Eazy Insure', logo: '/images/partners/eazy_insure.svg' },
    { name: 'Generali', logo: '/images/partners/generali.svg' },
    { name: 'Grawe', logo: '/images/partners/grawe.svg' },
    { name: 'Groupama', logo: '/images/partners/groupama.svg' },
    { name: 'Hellas', logo: '/images/partners/hellas.svg' },
    { name: 'Omniasig', logo: '/images/partners/omniasig.svg' },
  ];

  // Duplicate partners for seamless loop
  const duplicatedPartners = [...partners, ...partners, ...partners];

  return (
    <section className="bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Carousel Container */}
        <div className="relative overflow-hidden">
          {/* White Overlays for Desktop */}
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 md:w-32 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 md:w-32 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none"></div>

          {/* Carousel */}
          <div
            ref={carouselRef}
            className="flex items-center space-x-6 sm:space-x-8 md:space-x-12 py-6 overflow-hidden"
          >
            {duplicatedPartners.map((partner, index) => (
              <div
                key={`${partner.name}-${index}`}
                className="flex-shrink-0 flex items-center justify-center"
                style={{ minWidth: '160px' }}
              >
                <div className="relative w-32 h-16 sm:w-36 sm:h-18 md:w-40 md:h-20">
                  <Image
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    fill
                    className="object-contain"
                    sizes="(max-width: 640px) 128px, (max-width: 768px) 144px, 160px"
                    priority={index < 10}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnerCarousel;
