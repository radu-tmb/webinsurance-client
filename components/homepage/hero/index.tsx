'use client';

import HeroCard from './HeroCard';

const HeroSection = () => {
  return (
    <section className="relative z-0 bg-neutral px-4 pb-12 pt-12 text-[#1e293b] sm:px-6 sm:pb-16 sm:pt-16 lg:px-8 lg:pt-20">
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="space-y-4 text-center sm:space-y-6">
          <div className="mx-auto mb-4 max-w-4xl sm:mb-6">
            <h1 className="mb-4 text-2xl font-bold leading-tight text-[#1e293b] sm:mb-6 sm:text-3xl md:text-4xl lg:text-5xl">
              Asigurări online
            </h1>

            <p className="text-sm font-medium text-accent sm:text-base md:text-lg">
              Polița ta ajunge pe email
            </p>
          </div>

          <div className="mx-auto max-w-5xl space-y-2 sm:space-y-3">
            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              <HeroCard
                href="/asigurare-rca"
                title="RCA"
                subtitle="Asigurare obligatorie"
                ctaText="Calculează"
              />
              <HeroCard
                href="/asigurare-pad"
                title="LOCUINȚĂ"
                subtitle="Asigurare obligatorie"
                ctaText="Calculează"
              />
            </div>
          </div>

          <div className="py-4">
            <h1 className="text-2xl font-bold leading-tight text-[#1e293b] sm:text-3xl md:text-4xl lg:text-5xl">
              Partener oficial pentru Import Auto şi Finanţare
            </h1>
          </div>

          <div className="mx-auto max-w-5xl space-y-2 sm:space-y-3">
            <HeroCard
              href="/solutii-webcar"
              title="Import Auto"
              logoSrc="/images/logo-webcar.png"
              logoAlt="WEBCAR"
            />

            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              <HeroCard
                href="/asigurare-travel"
                title="CĂLĂTORIE"
                subtitle="Asigurare medicală"
                ctaText="Calculează"
              />
              <HeroCard
                href="/asigurare-facultativa-locuinta"
                title="ASIGURARE FACULTATIVĂ LOCUINȚĂ"
                subtitle="Asigurare suplimentară"
                ctaText="Calculează"
              />
            </div>

            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              <HeroCard
                href="/asigurare-casco"
                title="CASCO"
                subtitle="Asigurare facultativă auto"
                ctaText="Calculează"
              />
              <HeroCard
                href="/asigurare-malpraxis"
                title="MALPRAXIS"
                subtitle="Răspundere civilă profesională"
                ctaText="Calculează"
              />
            </div>

            <HeroCard
              href="/asigurare-asistenta-rutiera"
              title="ASISTENȚĂ RUTIERĂ"
              subtitle="Tractare și depanare 24/7"
              ctaText="Calculează"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
