import { CheckIcon } from '@heroicons/react/24/solid';

type ReasonItem = {
  title: string;
  description: string;
};

const WEBINSURANCE_REASONS: ReasonItem[] = [
  {
    title: 'Control total online',
    description:
      'Compari ofertele și îți emiți singur polița în câteva minute.',
  },
  {
    title: 'Consultant dedicat',
    description:
      'Primești recomandări reale și suport uman pentru decizii corecte.',
  },
  {
    title: 'Eficiență financiară',
    description:
      'Prețuri corecte, direct de la sursă, fără comisioane ascunse.',
  },
  {
    title: 'Emitere instantă',
    description:
      'Polița este procesată și transmisă securizat pe e-mail, imediat.',
  },
];

const WEBCAR_REASONS: ReasonItem[] = [
  {
    title: 'Tranzacții securizate',
    description:
      'Siguranță garantată prin proceduri certificate și parteneri verificați.',
  },
  {
    title: 'Inspecție tehnică riguroasă',
    description:
      'Verificăm istoricul și starea reală a mașinii înainte de livrare.',
  },
  {
    title: 'Finanțare accesibilă',
    description: 'Soluții de leasing sau credit auto, cu aprobare rapidă.',
  },
  {
    title: 'Livrare la cheie',
    description:
      'Gestionăm importul și înmatricularea. Primești mașina gata de drum.',
  },
];

const ReasonList = ({
  title,
  items,
}: {
  title: string;
  items: ReasonItem[];
}) => {
  return (
    <div>
      <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">
        {title}
      </h3>
      <ul className="space-y-4">
        {items.map(item => (
          <li key={item.title} className="flex items-start gap-3">
            <CheckIcon className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
            <p className="text-gray-700 leading-relaxed">
              <span className="font-semibold text-gray-900">{item.title}</span>
              {' – '}
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

const WhyChooseUsSection = () => {
  return (
    <section className="relative py-16 sm:py-20 bg-neutral overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] font-bold text-gray-900 tracking-tight">
            De ce să ne{' '}
            <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
              alegi?
            </span>
          </h2>
          <div className="mt-4 mx-auto h-[3px] w-12 bg-accent" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 lg:gap-16">
          <ReasonList
            title="De ce WebInsurance?"
            items={WEBINSURANCE_REASONS}
          />
          <div className="md:border-l md:border-gray-200 md:pl-12 lg:pl-16">
            <ReasonList title="De ce WebCar.eu?" items={WEBCAR_REASONS} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
