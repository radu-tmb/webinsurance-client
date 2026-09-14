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
    <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white pt-12 sm:pt-16 lg:pt-20 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden z-0">
      {/* Enhanced Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(120,119,198,0.15),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,119,198,0.15),transparent_50%)]"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-indigo-400/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center space-y-4 sm:space-y-6">
          {/* Enhanced Hero Content */}
          <div className="max-w-2xl mx-auto mb-4 sm:mb-6">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-white leading-tight">
              RCA si Asigurări online{' '}
            </h1>
            
            <p className="text-sm sm:text-base md:text-lg text-accent-light font-medium">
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
                href="/imobiliare"
                title="IMOBILIARE"
                subtitle="Consultanță imobiliară profesionistă"
                ctaText="Vezi mai multe detalii"
                icon={BuildingOfficeIcon}
              />
            </div>

            {/* Trust & Security Section - Compact Layout */}
            <div className="max-w-3xl mx-auto">
              <div className="bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl p-2.5 sm:p-3 lg:p-4 border border-white/10 shadow-lg">
                <div className="flex items-center space-x-2 sm:space-x-3 lg:space-x-4">
                  {/* Left Side - Trust Icon */}
                  <div className="flex-shrink-0">
                    <div className="relative">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-sm rounded-lg sm:rounded-xl border border-green-400/30 shadow-md flex items-center justify-center">
                        <svg
                          className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-green-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                          />
                        </svg>
                        {/* Animated Pulse Effect */}
                        <div className="absolute inset-0 bg-green-400/20 rounded-full animate-ping"></div>
                      </div>
                    </div>
                  </div>

                  {/* Right Side - Content */}
                  <div className="flex-1 min-w-0">
                    {/* Title and Description */}
                    <div className="mb-1.5 sm:mb-2">
                      <h3 className="text-xs sm:text-sm lg:text-base font-bold text-white mb-0.5 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                        Plăți securizate și protejate
                      </h3>
                      <p className="text-blue-100 text-xs leading-relaxed font-medium">
                        Tranzacții 100% sigure cu cele mai avansate tehnologii
                        de criptare SSL/TLS și protecție PCI DSS
                      </p>
                    </div>

                    {/* Trust Indicators - Cute and Trusted */}
                    <div className="flex items-center justify-center space-x-1 sm:space-x-1.5 lg:space-x-2">
                      <div className="flex items-center justify-center space-x-1 bg-green-500/10 rounded-md px-1.5 py-1 border border-green-400/20 shadow-sm">
                        <div className="w-1 h-1 bg-green-400 rounded-full animate-pulse"></div>
                        <span className="text-xs text-green-300 font-medium">
                          SSL/TLS
                        </span>
                      </div>
                      <div className="flex items-center justify-center space-x-1 bg-emerald-500/10 rounded-md px-1.5 py-1 border border-emerald-400/20 shadow-sm">
                        <div className="w-1 h-1 bg-emerald-400 rounded-full animate-pulse"></div>
                        <span className="text-xs text-emerald-300 font-medium">
                          PCI DSS
                        </span>
                      </div>
                      <div className="flex items-center justify-center space-x-1 bg-blue-500/10 rounded-md px-1.5 py-1 border border-blue-400/20 shadow-sm">
                        <div className="w-1 h-1 bg-blue-400 rounded-full animate-pulse"></div>
                        <span className="text-xs text-blue-300 font-medium">
                          256-bit
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
