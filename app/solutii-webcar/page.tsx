import {
  BanknotesIcon,
  BoltIcon,
  ClipboardDocumentCheckIcon,
  DocumentDuplicateIcon,
  ExclamationTriangleIcon,
  EyeIcon,
  GiftIcon,
  LifebuoyIcon,
  MagnifyingGlassIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TruckIcon,
} from '@heroicons/react/24/outline';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import WebcarCta from '@/components/webcar/WebcarCta';
import { WEBCAR_SITE_URL } from '@/helpers/constants';

export const metadata: Metadata = {
  title: 'Import Auto WEBCAR.eu - WebInsurance',
  description:
    'Cumperi o mașină din Europa și o asiguri super rapid, totul online, fără stres. WebInsurance și WEBCAR lucrează împreună pentru tine.',
  keywords:
    'WEBCAR, WebInsurance, mașini Europa, asigurări auto, import auto, finanțare auto',
  openGraph: {
    title: 'Import Auto WEBCAR.eu - WebInsurance',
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
    description: 'Găsești și cumperi asigurări rapid, direct de pe internet.',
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
      <section className="relative z-0 overflow-hidden bg-neutral px-4 pb-12 pt-12 text-[#1e293b] sm:px-6 sm:pb-16 sm:pt-16 lg:px-8 lg:pt-20">
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <p className="mb-6 inline-flex items-center rounded-full border border-[#1e293b] bg-white px-4 py-1.5 text-sm font-medium text-[#1e293b]">
            WebInsurance.ro × WEBCAR.eu
          </p>
          <h1 className="mx-auto mb-6 max-w-3xl text-2xl font-bold leading-snug text-[#1e293b] sm:text-3xl md:text-4xl">
            <span className="sm:block">
              Alege-ți mașina perfectă pe WEBCAR.eu,
            </span>{' '}
            <span className="sm:block">
              apoi{' '}
              <span className="text-accent">
                întoarce-te pe WebInsurance.ro
              </span>
            </span>{' '}
            <span className="sm:block">
              să o asiguri instant și să câștigi bonusuri!
            </span>
          </h1>
          <ul className="mx-auto max-w-3xl space-y-3 text-left text-base text-gray-700 sm:text-lg">
            <li className="flex items-start gap-3">
              <ExclamationTriangleIcon className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
              <span>
                Explorează ofertele pe WebCar, iar când ai luat decizia,
                întoarce-te în contul tău WebInsurance.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <ExclamationTriangleIcon className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
              <span>
                Te așteptăm cu asigurări rapide, 100% online, și{' '}
                <span className="font-semibold text-accent">
                  reduceri speciale
                </span>{' '}
                care conectează cele două platforme.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <ExclamationTriangleIcon className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
              <span>Tu conduci, noi ne asigurăm să o conduci fără griji.</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="bg-neutral px-4 pb-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          <div className="flex h-full flex-col">
            <p className="mb-2 text-sm font-semibold text-gray-600">
              Pas 1 - Cumpără în siguranță
            </p>
            <a
              href={WEBCAR_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full flex-wrap items-center justify-center gap-2 rounded-xl border border-[#1e293b] bg-white px-4 py-4 text-base font-bold text-[#1e293b] transition-colors hover:bg-gray-200"
            >
              Explorează
              <Image
                src="/images/logo-webcar.png"
                alt="WEBCAR"
                width={140}
                height={32}
                className="h-6 w-auto"
                unoptimized
              />
            </a>
            <p className="mt-2 text-sm text-gray-600">
              Se deschide într-o fereastră nouă pentru a păstra WebInsurance
              activ
            </p>
          </div>

          <div className="flex h-full flex-col">
            <p className="mb-2 text-sm font-semibold text-gray-600">
              Pas 2 - Protejează-ți investiția
            </p>
            <Link
              href="/login"
              className="flex w-full flex-wrap items-center justify-center gap-2 rounded-xl border border-[#1e293b] bg-white px-4 py-4 text-base font-bold text-[#1e293b] transition-colors hover:bg-gray-200"
            >
              Intră în contul
              <Image
                src="/images/logo-webinsurance.svg"
                alt="WebInsurance"
                width={160}
                height={32}
                className="h-6 w-auto"
                unoptimized
              />
            </Link>
            <p className="mt-2 text-sm text-gray-600">
              Creează cont sau asigură rapid mașina aleasă
            </p>
          </div>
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

      <section className="bg-neutral py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-lg sm:p-8">
            <WebcarCta
              title="Ce poți face acum:"
              note={
                <>
                  Dacă intri din nou în cont sau{' '}
                  <a
                    href="tel:0711909111"
                    className="font-semibold text-accent hover:text-accent-dark underline underline-offset-2"
                  >
                    ne suni la telefon
                  </a>
                  , echipa noastră va avea grijă să primești și să folosești
                  toate avantajele fix la momentul potrivit.
                </>
              }
            />
          </div>
        </div>
      </section>
    </>
  );
}
