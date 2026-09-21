import {
  BanknotesIcon,
  BoltIcon,
  ClipboardDocumentCheckIcon,
  DocumentDuplicateIcon,
  EyeIcon,
  GiftIcon,
  LifebuoyIcon,
  MagnifyingGlassIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TruckIcon,
} from '@heroicons/react/24/outline';
import { Metadata } from 'next';

import WebcarCta from '@/components/webcar/WebcarCta';

export const metadata: Metadata = {
  title: 'Soluții Auto WEBCAR.eu - WebInsurance',
  description:
    'Cumperi o mașină din Europa și o asiguri super rapid, totul online, fără stres. WebInsurance și WEBCAR lucrează împreună pentru tine.',
  keywords:
    'WEBCAR, WebInsurance, mașini Europa, asigurări auto, import auto, finanțare auto',
  openGraph: {
    title: 'Soluții Auto WEBCAR.eu - WebInsurance',
    description:
      'Cumperi o mașină din Europa și o asiguri super rapid, totul online, fără stres.',
    type: 'website',
    url: 'https://webinsurance.ro/solutii-webcar',
  },
};

const ACCOUNT_BENEFITS = [
  {
    title: 'Reduceri și Bonusuri',
    description:
      'Primești bonusuri pe WEBCAR pentru orice asigurare pe care o cumperi de la WebInsurance.',
    icon: GiftIcon,
  },
  {
    title: 'Asigurări rapide, online',
    description:
      'Găsești și cumperi asigurări rapid, direct de pe internet.',
    icon: BoltIcon,
  },
  {
    title: 'Toate actele într-un singur loc',
    description:
      'Nu mai pierzi hârtiile prin casă. Găsești polițele și documentele mașinii imediat, ori de câte ori ai nevoie.',
    icon: DocumentDuplicateIcon,
  },
  {
    title: 'Ajutor când ai nevoie',
    description:
      'Ai echipă de suport care te ajută să folosești toate avantajele la momentul potrivit.',
    icon: LifebuoyIcon,
  },
];

const EXPERIENCE_POINTS = [
  {
    title: 'Cumperi și asiguri, fără drumuri',
    description:
      'Te ocupi și de cumpărarea mașinii, și de asigurarea ei, fără să faci drumuri degeaba și fără să riști nimic.',
    icon: TruckIcon,
  },
  {
    title: 'Totul la vedere, totul verificat',
    description:
      'Totul este la vedere, pe internet, iar noi verificăm fiecare detaliu ca tu să fii mereu în siguranță.',
    icon: EyeIcon,
  },
  {
    title: 'Ușor de la primul pas',
    description:
      'Totul este făcut ca să îți fie ușor, de când îți alegi mașina până când o asiguri complet.',
    icon: ShieldCheckIcon,
  },
];

const WEBCAR_OFFERS = [
  {
    title: 'Sfaturi și Cumpărare Sigură',
    description:
      'Te ajutăm să alegi o mașină nouă sau folosită din Europa, asigurându-ne că absolut toate actele sunt în regulă.',
    icon: SparklesIcon,
  },
  {
    title: 'Bani pentru Mașină, Rapid',
    description:
      'Îți oferim opțiuni bune de credit sau leasing și îți dăm un răspuns în cam 2 zile.',
    icon: BanknotesIcon,
  },
  {
    title: 'Control Atent',
    description:
      'Verificăm mașina pe toate părțile (cum arată, cum merge, câți kilometri are cu adevărat și dacă a fost lovită vreodată).',
    icon: MagnifyingGlassIcon,
  },
  {
    title: 'Garanție Basic + extinsă',
    description: 'Acoperire 1–2 ani pentru siguranță suplimentară.',
    icon: ShieldCheckIcon,
  },
  {
    title: 'Fără Bătăi de Cap la Ghișeu',
    description:
      'Ne ocupăm noi de înscrierea mașinii și de toate actele necesare pentru RAR, ca tu să nu stai la cozi.',
    icon: ClipboardDocumentCheckIcon,
  },
];

export default function WebcarSolutionsPage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-primary via-primary-light to-primary-dark text-white pt-12 sm:pt-16 lg:pt-20 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden z-0">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(43,84,138,0.35),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(197,160,89,0.18),transparent_50%)]"></div>
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary-light/20 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <p className="inline-flex items-center rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-sm font-medium text-accent-light mb-6">
            WebInsurance × WEBCAR.eu
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
            De ce să folosești WebInsurance și WEBCAR împreună?
          </h1>
          <p className="text-lg sm:text-xl text-blue-100 leading-relaxed max-w-3xl mx-auto">
            Cele două platforme fac echipă ca să te ajute să cumperi o mașină
            din Europa și să o asiguri super rapid, totul online, fără stres și
            fără bătăi de cap.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-neutral">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Ce câștigi dacă îți faci cont gratuit?
            </h2>
            <div className="mt-4 mx-auto h-[3px] w-12 bg-accent" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 mb-10 sm:mb-14">
            {ACCOUNT_BENEFITS.map(item => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="bg-white rounded-2xl p-6 border border-gray-100 shadow-lg"
                >
                  <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100">
            <WebcarCta
              title="Ce vrei să faci acum?"
              note={
                <>
                  <a
                    href="tel:0711909111"
                    className="font-semibold text-accent hover:text-accent-dark"
                  >
                    Sună-ne
                  </a>{' '}
                  sau întoarce-te în cont, iar noi avem grijă să nu ratezi
                  niciun avantaj când cumperi ceva.
                </>
              }
            />
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14 max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Cum funcționează?
            </h2>
            <div className="mt-4 mx-auto h-[3px] w-12 bg-accent" />
            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              Scapi de alergătură, de cozile de la ghișee și de frica de a nu
              greși ceva. Totul este simplu, sigur și gândit să te protejeze de
              la primul pas până la drum bun.
            </p>
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-8">
            O Experiență Simplă și Sigură cu Mașina Ta
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EXPERIENCE_POINTS.map((item, index) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-8 h-8 rounded-full bg-accent text-primary text-sm font-bold flex items-center justify-center">
                      {index + 1}
                    </span>
                    <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                      <Icon className="w-5 h-5 text-blue-700" />
                    </div>
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">
                    {item.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-neutral">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Ce Oferă Serviciile WEBCAR, pe Scurt
            </h2>
            <div className="mt-4 mx-auto h-[3px] w-12 bg-accent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {WEBCAR_OFFERS.map((item, index) => {
              const Icon = item.icon;
              const isLastOdd = index === WEBCAR_OFFERS.length - 1;
              return (
                <article
                  key={item.title}
                  className={`flex items-start gap-4 bg-gray-50 rounded-2xl p-6 border border-gray-100 ${
                    isLastOdd ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative bg-gradient-to-r from-primary via-primary-light to-primary-dark py-12 sm:py-16 text-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary-light/20 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <WebcarCta
            variant="dark"
            title="Ce poți face acum:"
            note={
              <>
                Dacă intri din nou în cont sau{' '}
                <a
                  href="tel:0711909111"
                  className="font-semibold text-accent-light hover:text-white underline underline-offset-2"
                >
                  ne suni la telefon
                </a>
                , echipa noastră va avea grijă să primești și să folosești toate
                avantajele fix la momentul potrivit.
              </>
            }
          />
        </div>
      </section>
    </>
  );
}
