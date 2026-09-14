import {
  CheckCircleIcon,
  PhoneIcon,
  ShieldCheckIcon,
  StarIcon,
} from '@heroicons/react/24/outline';
import React from 'react';

const WHY_CHOOSE_US = [
  {
    title: 'Experiență de 25+ ani',
    description:
      'Cu o experiență de peste 25 de ani pe piața românească, suntem partenerul tău de încredere pentru toate tipurile de asigurări.',
    icon: StarIcon,
    accent: 'bg-accent',
  },
  {
    title: 'Prețuri competitive',
    description:
      'Negociem direct cu asigurătorii pentru a-ți oferi cele mai bune prețuri și condiții pentru asigurările tale.',
    icon: CheckCircleIcon,
    accent: 'bg-green-500',
  },
  {
    title: 'Suport Luni-Vineri 10:00-18:00',
    description:
      'Echipa noastră este disponibilă de Luni până Vineri 10:00-18:00 pentru a-ți oferi asistență și să răspundă la toate întrebările tale.',
    icon: PhoneIcon,
    accent: 'bg-blue-500',
  },
  {
    title: 'Proces simplu',
    description:
      'Simplificăm procesul de asigurare cu tehnologii moderne și proceduri eficiente pentru o experiență fără stres.',
    icon: ShieldCheckIcon,
    accent: 'bg-purple-500',
  },
];

const WhyChooseUsSection: React.FC = () => {
  return (
    <section className="relative py-16 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-64 h-64 bg-blue-200/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-indigo-200/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-accent/10 to-accent-light/10 border border-accent/50 text-accent-dark text-sm font-semibold mb-4 backdrop-blur-sm">
            <StarIcon className="h-4 w-4 mr-2" />
            Avantajele noastre
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            De ce să ne{' '}
            <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
              alegi?
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Descoperă avantajele care ne fac partenerul tău de încredere
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {WHY_CHOOSE_US.map(item => (
            <div
              key={item.title}
              className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 flex flex-col md:flex-row items-start gap-4 border border-white/60 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div
                className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${item.accent} shadow-lg group-hover:scale-110 transition-transform duration-300`}
              >
                <item.icon className="h-6 w-6 text-white" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-accent transition-colors duration-200">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
