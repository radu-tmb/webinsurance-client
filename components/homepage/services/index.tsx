'use client';

import ServiceCard from './ServiceCard';
import {
  GlobeAltIcon,
  HeartIcon,
  HomeIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TruckIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline';

const ServicesSection = () => {
  return (
    <section className="relative py-12 sm:py-16 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-indigo-200/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-56 h-56 bg-purple-200/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center px-4 sm:px-5 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-200/50 text-blue-700 text-sm font-semibold mb-4 sm:mb-5 backdrop-blur-sm">
            <SparklesIcon className="h-4 w-4 mr-2" />
            Serviciile noastre
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
            Oferim soluții complete de{' '}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              asigurări
            </span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Fie că este vorba de locuință, sănătate, auto sau viață, avem
            soluții personalizate care îți asigură protecție și siguranță. Alege
            asigurarea potrivită și bucură-te de liniște deplină!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <ServiceCard
            title="Asistență rutieră"
            description="Fii pregătit pentru orice situație pe drum cu serviciul nostru de asistență rutieră. 
                    De la pană de cauciuc la defecțiuni tehnice, suntem aici să te ajutăm 24/7."
            icon={TruckIcon}
            baseColor="blue"
            secondaryColor="indigo"
          />

          <ServiceCard
            title="Asigurări de locuințe"
            description="Protejează-ți casa și liniștea sufletească cu asigurarea noastră de locuințe! 
                    Fie că ești proprietar sau chiriaș, oferim soluții personalizate."
            icon={HomeIcon}
            baseColor="green"
            secondaryColor="emerald"
            buttons={[
              {
                text: 'Asigurare PAD',
                link: '/asigurare-pad',
              },
              {
                text: 'Asigurare facultativă locuințe',
                link: '/asigurare-facultativa-locuinta',
                baseColor: 'blue',
                secondaryColor: 'indigo',
              },
            ]}
          />

          <ServiceCard
            title="Asigurări de viață"
            description="Protejează-ți familia și viitorul cu o asigurare de viață. Oferă-le celor dragi 
                    siguranță financiară în momentele dificile."
            icon={HeartIcon}
            baseColor="red"
            secondaryColor="pink"
          />

          <ServiceCard
            title="Asigurări medicale pentru călătorii"
            description="Pleci în vacanță? Asigură-ți sănătatea cu o asigurare medicală de călătorie! 
                    Fii pregătit pentru orice situație neprevăzută, oriunde te-ai afla."
            icon={GlobeAltIcon}
            baseColor="purple"
            secondaryColor="violet"
            buttons={[
              {
                link: '/asigurare-travel',
                text: 'Asigurare travel',
              },
            ]}
          />

          <ServiceCard
            title="Asigurări de sănătate"
            description="Asigură-ți sănătatea cu o poliță care îți oferă protecție completă. 
                    De la consultații medicale și spitalizare, până la intervenții chirurgicale."
            icon={ShieldCheckIcon}
            baseColor="teal"
            secondaryColor="cyan"
          />

          <ServiceCard
            title="Asigurări de bunuri"
            description="Protejează-ți bunurile valoroase cu o asigurare dedicată. Fie că vorbim de 
                    echipamente electronice, mobilier sau alte obiecte de preț."
            icon={UserGroupIcon}
            baseColor="orange"
            secondaryColor="amber"
          />
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
