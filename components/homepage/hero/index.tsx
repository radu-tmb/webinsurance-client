'use client';

import HeroCard from './HeroCard';
import {
  BuildingOfficeIcon,
  GlobeAltIcon,
  HomeIcon,
  ShieldCheckIcon,
  TruckIcon,
} from '@heroicons/react/24/outline';

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary via-primary-light to-primary-dark text-white pt-12 sm:pt-16 lg:pt-20 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden z-0">
      {/* Enhanced Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(43,84,138,0.35),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(197,160,89,0.18),transparent_50%)]"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary-light/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center space-y-4 sm:space-y-6">
          {/* Enhanced Hero Content */}
          <div className="max-w-2xl mx-auto mb-4 sm:mb-6">
            <p className="text-sm sm:text-base md:text-lg text-blue-100 leading-relaxed mb-3 sm:mb-4">
              Compară. Alege. Asigură-te singur în câteva minute
            </p>

            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-white leading-tight">
              RCA si Asigurări online{' '}
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-accent font-medium">
              Polița ta este transmisă securizat pe email.
            </p>
          </div>

          {/* Enhanced Main Insurance Types Section */}
          <div className="max-w-5xl mx-auto">
            {/* Enhanced Insurance Type Cards */}
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mb-4 sm:mb-6">
              <HeroCard
                href="/asigurare-rca"
                title="RCA"
                subtitle="Asigurare obligatorie pentru vehicule"
                ctaText="Calculează"
                icon={TruckIcon}
              />

              <HeroCard
                href="/asigurare-travel"
                title="TRAVEL"
                subtitle="Asigurare medicală pentru călătorii"
                ctaText="Calculează"
                icon={GlobeAltIcon}
              />

              <HeroCard
                href="/asigurare-pad"
                title="PAD"
                subtitle="Asigurare obligatorie pentru locuințe"
                ctaText="Calculează"
                icon={HomeIcon}
              />

              <HeroCard
                href="/asigurare-facultativa-locuinta"
                title="ASIGURARE FACULTATIVĂ LOCUINȚĂ"
                subtitle="Asigurare suplimentară pentru locuințe"
                ctaText="Calculează"
                icon={ShieldCheckIcon}
              />
            </div>

            {/* Imobiliare Button - Full Width */}
            <div className="w-full mt-2 sm:mt-3 mb-4 sm:mb-6">
              <HeroCard
                href="/solutii-webcar"
                title="Soluții Auto WEBCAR.eu"
                subtitle="Achiziții europene. Garanție și Finanțare"
                ctaText="Vezi mai multe detalii"
                icon={TruckIcon}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
