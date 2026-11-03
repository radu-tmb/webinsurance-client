import {
  CheckCircleIcon,
  ClockIcon,
  DocumentTextIcon,
  EnvelopeIcon,
  GiftIcon,
  UserPlusIcon,
} from '@heroicons/react/24/outline';

const benefits = [
  {
    title: 'Completare automată',
    description: 'Toate câmpurile se completează automat cu datele tale',
    icon: CheckCircleIcon,
  },
  {
    title: 'Polițe centralizate',
    description: 'Găsește toate polițele tale într-un singur loc',
    icon: DocumentTextIcon,
  },
  {
    title: 'Salvare progres',
    description: 'Salvează și continuă formularele mai târziu',
    icon: ClockIcon,
  },
  {
    title: 'Profil personalizat',
    description: 'Ofertă personalizată bazată pe istoricul tău',
    icon: UserPlusIcon,
  },
  {
    title: 'Notificări expirare',
    description:
      'Primești email cu 30 de zile, respectiv 5 zile înainte să expire polița.',
    icon: EnvelopeIcon,
  },
  {
    title: 'Beneficii la achiziție auto',
    description:
      'Primești bonusuri pe WEBCAR pentru orice asigurare pe care o cumperi de la WebInsurance.',
    icon: GiftIcon,
  },
];

const AccountBenefits = () => {
  return (
    <section className="px-4 pb-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
        <h2 className="mb-6 text-xl font-bold text-[#1e293b] sm:text-2xl">
          Descoperă avantajele contului tău:
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {benefits.map(benefit => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className="flex items-start gap-3 rounded-xl border border-gray-200 bg-neutral p-4"
              >
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-white">
                  <Icon className="h-5 w-5 text-[#1e293b]" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#1e293b]">
                    {benefit.title}
                  </h3>
                  <p className="text-xs text-gray-600">{benefit.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AccountBenefits;
