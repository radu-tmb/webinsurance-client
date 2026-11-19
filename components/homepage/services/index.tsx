import { CheckIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';

type ServiceItem = {
  title: string;
  description: string;
  href?: string;
};

const INSURANCE_SERVICES: ServiceItem[] = [
  {
    title: 'Asistență rutieră',
    description: 'ajutor rapid în orice situație pe drum.',
    href: '/asigurare-asistenta-rutiera',
  },
  {
    title: 'RCA',
    description:
      'asigurarea obligatorie pentru daune către terți; direct online, automatizat.',
    href: '/asigurare-rca',
  },
  {
    title: 'CASCO',
    description: 'protecție completă pentru propriul vehicul.',
    href: '/asigurare-casco',
  },
  {
    title: 'Asigurări de locuințe',
    description:
      'acoperire pentru clădiri și chiriași (PAD + facultative).',
  },
  {
    title: 'Asigurări de viață',
    description: 'siguranță financiară pentru familie.',
  },
  {
    title: 'Asigurări medicale pentru călătorii',
    description: 'protecție medicală în vacanțe.',
    href: '/asigurare-travel',
  },
  {
    title: 'Asigurări de sănătate',
    description: 'acces la consultații, spitalizare și intervenții.',
  },
  {
    title: 'Asigurări de bunuri',
    description: 'protecție pentru obiecte valoroase.',
  },
  {
    title: 'Asigurări de malpraxis',
    description:
      'răspundere civilă profesională pentru personalul medical și farmaceutic.',
    href: '/asigurare-malpraxis',
  },
];

const WEBCAR_SERVICES: ServiceItem[] = [
  {
    title: 'Consultanță auto personalizată',
    description:
      'suport complet în alegerea și configurarea unei mașini, noi sau rulate.',
  },
  {
    title: 'Finanțare personalizată',
    description: 'opțiuni flexibile de leasing sau credit auto.',
  },
  {
    title: 'Aprobare rapidă',
    description: 'analiză și ofertă în aproximativ 2 zile.',
  },
  {
    title: 'Achiziție din Spațiul Economic European',
    description: 'mașini verificate, cu acte în regulă.',
  },
  {
    title: 'Evaluare tehnică și estetică',
    description: 'verificare completă a mașinii înainte de achiziție.',
  },
  {
    title: 'Verificare kilometri și istoric',
    description:
      'doar vehicule cu kilometraj real și fără incidente majore.',
  },
  {
    title: 'Garanție Basic + Extinsă',
    description: 'acoperire 1–2 ani pentru siguranță suplimentară.',
  },
  {
    title: 'Servicii after-sales',
    description: 'buy-back, garanție extinsă, accesorii și consumabile.',
  },
  {
    title: 'Siguranța tranzacției',
    description: 'verificări riguroase pentru achiziții 100% sigure.',
  },
  {
    title: 'Înmatriculare',
    description:
      'gestionarea completă a procesului, fără drumuri la ghișee.',
  },
  {
    title: 'Omologare RAR',
    description: 'suport pentru toate documentele necesare.',
  },
];

const ServiceList = ({
  title,
  titleHref,
  items,
}: {
  title: string;
  titleHref?: string;
  items: ServiceItem[];
}) => {
  const heading = (
    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">
      {title}
    </h3>
  );

  return (
    <div>
      {titleHref ? (
        <Link href={titleHref} className="inline-block hover:text-accent">
          {heading}
        </Link>
      ) : (
        heading
      )}
      <ul className="space-y-4">
        {items.map(item => (
          <li key={item.title} className="flex items-start gap-3">
            <CheckIcon className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
            <p className="text-gray-700 leading-relaxed">
              {item.href ? (
                <Link
                  href={item.href}
                  className="font-semibold text-gray-900 hover:text-accent transition-colors"
                >
                  {item.title}
                </Link>
              ) : (
                <span className="font-semibold text-gray-900">
                  {item.title}
                </span>
              )}
              {' – '}
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

const ServicesSection = () => {
  return (
    <section
      id="servicii"
      className="relative py-16 sm:py-20 bg-neutral overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] font-bold text-gray-900 tracking-tight">
            Servicii complete
          </h2>
          <div className="mt-4 mx-auto h-[3px] w-12 bg-accent" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 lg:gap-16">
          <ServiceList title="Servicii Asigurări" items={INSURANCE_SERVICES} />
          <div className="md:border-l md:border-gray-200 md:pl-12 lg:pl-16">
            <ServiceList
              title="Servicii Auto WEBCAR.eu"
              titleHref="/solutii-webcar"
              items={WEBCAR_SERVICES}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
