import {
  CheckCircleIcon,
  PhoneIcon,
  SparklesIcon,
  StarIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline';
import { ChatBubbleLeftRightIcon } from '@heroicons/react/24/solid';
import { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Imobiliare - Asig24 | Consultanță imobiliară profesionistă în Cluj',
  description:
    'Consultanță imobiliară profesionistă în Cluj-Napoca. Peste 22 de ani de experiență în imobiliare. Vânzări, cumpărări, investiții și dezvoltare imobiliară.',
  keywords:
    'imobiliare, Cluj, vânzări, cumpărări, investiții, dezvoltare imobiliară, consultanță',
  openGraph: {
    title: 'Imobiliare - Asig24',
    description:
      'Consultanță imobiliară profesionistă în Cluj-Napoca cu peste 22 de ani de experiență.',
    type: 'website',
    url: 'https://Asig24.ro/imobiliare',
  },
};

export default function RealEstatePage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white pt-12 sm:pt-16 lg:pt-20 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden z-0">
        {/* Enhanced Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(120,119,198,0.15),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,119,198,0.15),transparent_50%)]"></div>
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-indigo-400/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="space-y-6">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Despre mine și{' '}
                <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
                  pasiunea mea pentru imobiliare
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-blue-100 leading-relaxed">
                Într-o zi, în anul 2003, pasiunea mea pentru imobiliare a prins
                viață. Lucram cu cea mai mare agenție imobiliară din Cluj și, de
                atunci, am avut onoarea de a ghida și consilia cumpărători,
                vânzători, investitori și dezvoltatori de ansambluri imobiliare.
                Timp de peste două decenii, am avut o misiune clară: să
                construiesc relații solide și de încredere cu fiecare client,
                concentrându-mă pe nevoile lor unice și oferindu-le servicii
                personalizate.
              </p>

              {/* Statistics */}
              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="text-center">
                  <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-accent mb-2">
                    22+
                  </div>
                  <div className="text-lg sm:text-xl text-blue-200 font-medium">
                    ani de experiență
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-accent mb-2">
                    1024+
                  </div>
                  <div className="text-lg sm:text-xl text-blue-200 font-medium">
                    colaborări încheiate
                  </div>
                </div>
              </div>
            </div>

            {/* Image Section */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/Carmen-Perde.webp"
                  alt="Carmen Perde - Consultanță Imobiliară"
                  width={600}
                  height={800}
                  className="w-full h-auto object-cover"
                  style={{ width: 'auto', height: 'auto' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-lg p-4">
                <a
                  href="tel:0741055712"
                  className="flex items-center space-x-3 hover:scale-105 transition-transform duration-200 cursor-pointer"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
                    <PhoneIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      Contact
                    </div>
                    <div className="text-lg font-bold text-blue-600">
                      0741 055 712
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-12 sm:py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                De ce să colaborezi cu mine?
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                <strong>
                  Într-o piață în continuă mișcare, mă dedic să rămân informat
                  și conectat cu ultimele tendințe și schimbări legislative
                </strong>
                , astfel încât să îți pot oferi cele mai actuale sfaturi și
                soluții.
              </p>
            </div>

            {/* Vision Section */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <SparklesIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Viziunea mea
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Fiecare proprietate are o poveste, iar eu sunt aici să o
                    descopăr și să o transform în realitate pentru clienții mei.
                    Îmi doresc să creez experiențe memorabile și să ofer soluții
                    personalizate, fie că este vorba de o casă de familie, un
                    proiect de investiții sau dezvoltarea unui ansamblu
                    rezidențial.
                  </p>
                </div>
              </div>
            </div>

            {/* Success Section */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <StarIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Succesul în imobiliare
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Pentru mine, succesul în imobiliare înseamnă mai mult decât
                    finalizarea unei tranzacții. Înseamnă să înțeleg viziunea și
                    dorințele fiecărui client, să creez o experiență unică și să
                    ofer soluții adaptate fiecărei situații.
                  </p>
                </div>
              </div>
            </div>

            {/* Trusted Collaborations Section */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-red-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <UserGroupIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Colaborări de încredere
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Un aspect esențial al activității mele este colaborarea
                    strânsă cu parteneri de încredere din domeniu. Lucrez
                    îndeaproape cu cabinete notariale și de avocatură din Cluj,
                    ceea ce îmi permite să ofer clienților mei servicii complete
                    și fără complicații. Această rețea solidă de profesioniști
                    ne oferă sprijin și garanția că fiecare tranzacție este
                    gestionată cu maximă responsabilitate și transparență.
                  </p>
                </div>
              </div>
            </div>

            {/* Personalized Services Section */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <CheckCircleIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-3">
                    Servicii personalizate, orientate către tine
                  </h3>
                  <p className="leading-relaxed mb-4">
                    Fiecare client este unic, iar eu cred cu tărie că soluțiile
                    standard nu răspund tuturor nevoilor. De aceea, îmi iau timp
                    să înțeleg profund dorințele tale și să îți ofer consultanță
                    imobiliară care nu doar răspunde cerințelor tale, ci te și
                    inspiră.
                  </p>
                  <p className="font-semibold text-blue-100">
                    Fie că ești la început de drum în căutarea unei locuințe sau
                    un investitor experimentat, sunt aici pentru a te ghida pas
                    cu pas, adaptând fiecare strategie pentru a atinge
                    obiectivele tale.
                  </p>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Împreună, transformăm visele tale imobiliare în realitate!
              </h3>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:0741055712"
                  className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-200"
                >
                  <PhoneIcon className="w-5 h-5 mr-2" />
                  0741 055 712
                </a>
                <a
                  href="https://wa.me/40741055712"
                  className="inline-flex items-center justify-center px-6 py-3 border border-green-600 text-base font-medium rounded-lg text-green-600 bg-white hover:bg-green-50 transition-colors duration-200"
                >
                  <ChatBubbleLeftRightIcon className="w-5 h-5 mr-2" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
