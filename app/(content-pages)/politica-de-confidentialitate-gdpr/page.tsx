import { LockClosedIcon } from '@heroicons/react/24/outline';
import { Metadata } from 'next';

import PageHeader from '@/components/layout/PageHeader';

export const metadata: Metadata = {
  title: 'Politica de confidențialitate GDPR - WebInsurance | Asigurări online',
  description:
    'Politica de confidențialitate și prelucrare a datelor cu caracter personal conform GDPR. Informații despre protecția datelor personale.',
  keywords:
    'GDPR, confidențialitate, date personale, protecție date, asigurări online',
  openGraph: {
    title: 'Politica de confidențialitate GDPR - WebInsurance',
    description:
      'Politica de confidențialitate și prelucrare a datelor cu caracter personal conform GDPR.',
    type: 'website',
    url: 'https://webinsurance.ro/politica-de-confidentialitate-gdpr',
  },
};

export default function GRPRPrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        icon={LockClosedIcon}
        title="Politica de confidențialitate GDPR"
        description="Protecția datelor dumneavoastră cu caracter personal este importantă pentru noi"
        baseColor="blue"
        accentColor="indigo"
      />

      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 sm:p-8 lg:p-10">
            {/* Introduction */}
            <div className="prose prose-lg max-w-none">
              <div className="bg-blue-50 rounded-lg p-6 mb-8 border-l-4 border-blue-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Politica de prelucrare a datelor cu caracter personal GDPR
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  GALMAXAS SRL, proprietar al website-ului webinsurance.ro,
                  înregistrată la Registrul Comerțului sub C.I.F. 38759521,
                  având sediul pe Str. Sub Cetate, nr. 15A, Floresti, Cluj, tel.
                  <a href="tel:0724906906" className="text-primary-600">
                    0724906906
                  </a>
                  , email{' '}
                  <a
                    href="mailto:contact@webinsurance.ro"
                    className="text-primary-600"
                  >
                    contact@webinsurance.ro
                  </a>
                  , reprezentata de Gal Horea Mihai înregistrat în Registrul
                  Intermediarilor în Asigurări și/sau Reasigurări sub numărul
                  RAF43176 ca asistent în brokeraj al Inter Broker de Asigurare
                  SRL, număr înregistrare Registrul Brokerilor RBK-690,
                  reprezentata legal prin Gal Horea Mihai în vederea prestării
                  serviciilor de asistent în brokeraj și a prestării serviciilor
                  de intermediere și vânzare a altor produse conexe (roviniete,
                  asistență rutieră etc), colectează și prelucrează datele
                  personale în conformitate cu prevederile legale în materie de
                  prelucrare a datelor cu caracter personal. Rolul prezentei
                  informări este de a explica modul în care datele dumneavoastră
                  personale sunt utilizate și scopul în care acestea sunt
                  folosite.
                </p>
              </div>

              {/* Important Notice */}
              <div className="bg-yellow-50 rounded-lg p-6 mb-8 border-l-4 border-yellow-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Va rugăm să citiți cu atenție această Notificare
                </h2>

                <p className="text-gray-700 leading-relaxed">
                  GALMAXAS SRL în calitate de operator autorizat de date
                  personale apreciază vizita dumneavoastră pe site-ul
                  webinsurance.ro și interesul fată de serviciile și produsele
                  oferite. Protecția datelor dumneavoastră cu caracter personal
                  („datele dumneavoastră”) este importantă pentru noi și dorim
                  să vă simțiți în siguranță vizitând site-ul nostru.
                </p>
              </div>

              {/* Data Collection */}
              <div className="bg-green-50 rounded-lg p-6 mb-8 border-l-4 border-green-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Ce informații colectăm de la dumneavoastră?
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Când vizitați site-ul webinsurance.ro, serverul dedicat
                  acestui site înregistrează automat detalii despre vizita
                  dumneavoastră incluzând:
                </p>

                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
                  <li>adresa IP;</li>
                  <li>tipul de sofware utilizat de browser;</li>
                  <li>data și durata vizitei dumneavoastră.</li>
                </ul>

                <p className="text-gray-700 leading-relaxed mb-4">
                  De asemenea, colectăm și prelucrăm diferite tipuri de date
                  incluzând:
                </p>

                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>nume, prenume;</li>
                  <li>adresă;</li>
                  <li>date de contact (telefon, email).</li>
                </ul>
              </div>

              {/* Data Categories */}
              <div className="bg-purple-50 rounded-lg p-6 mb-8 border-l-4 border-purple-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Categorii de date personale prelucrate
                </h2>

                <div className="space-y-4">
                  <div>
                    <strong className="text-gray-900">
                      1. Date personale de identificare
                    </strong>
                    <p className="text-gray-700 mt-1">
                      Nume, prenume, adresă, varstă, data nașterii, sex,
                      telefon, e-mail, CNP, permis conducere, CI, pasaport,
                      naționalitate, semnatură olografă și semnatură în format
                      digital.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">
                      2. Date privind familia și stilul de viață
                    </strong>
                    <p className="text-gray-700 mt-1">
                      Starea civilă, detalii despre
                      familie/soț/partener/copii/persoane în întreținere,
                      hobby-uri, sporturi practicate.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">
                      3. Date privind educația și experiența profesională
                    </strong>
                    <p className="text-gray-700 mt-1">
                      Istoric educație și training, calificări, certificări.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">
                      4. Date privind activitățile de afaceri
                    </strong>
                    <p className="text-gray-700 mt-1">
                      Ocupație, funcție, istoric profesional, bunuri sau
                      servicii furnizate.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">
                      5. Date privind istoricul de asigurare
                    </strong>
                    <p className="text-gray-700 mt-1">
                      Informații privind polițele de asigurare și daunele
                      aferente acestora.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">
                      6. Date privind sănătatea
                    </strong>
                    <p className="text-gray-700 mt-1">
                      Date privind starea de sănătate fizică și psihică sau
                      afecțiunile medicale declarate.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">
                      7. Detalii personale financiare
                    </strong>
                    <p className="text-gray-700 mt-1">
                      Informații legate de contul bancar, venituri, facilități
                      fiscale sau beneficii sociale.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">
                      8. Date privind bunurile deținute
                    </strong>
                    <p className="text-gray-700 mt-1">
                      Date privind autovehiculul, imobilul sau bunul asigurat
                      deținut.
                    </p>
                  </div>
                </div>
              </div>

              {/* Purpose of Data Processing */}
              <div className="bg-blue-50 rounded-lg p-6 mb-8 border-l-4 border-blue-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Scopul în care datele personale sunt utilizate
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  GALMAXAS SRL colectează și prelucrează datele dumneavoastră
                  personale în următoarele scopuri:
                </p>

                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>
                    Prestarea serviciilor de intermediere în asigurări (ofertare
                    și emitere polițe de asigurare)
                  </li>
                  <li>
                    Marketing, pentru informarea și acordarea de beneficii de
                    loialitate
                  </li>
                  <li>
                    Raportări interne sau către alte entități aflate în relații
                    contractuale
                  </li>
                  <li>Efectuarea de analize statistice/actuariale</li>
                  <li>
                    Soluționarea potențialelor litigii deferite instanțelor
                  </li>
                  <li>
                    Soluționarea reclamațiilor și a solicitărilor din partea
                    clienților
                  </li>
                  <li>
                    Identificarea clienților și efectuarea de verificări de
                    integritate
                  </li>
                  <li>
                    Prevenirea spălării banilor și finanțării actelor de
                    terorism
                  </li>
                  <li>Asigurarea măsurilor de securitate necesare</li>
                  <li>Recuperarea creantelor</li>
                </ul>
              </div>

              {/* Data Recipients */}
              <div className="bg-orange-50 rounded-lg p-6 mb-8 border-l-4 border-orange-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Destinatarii datelor personale
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Categoriile de destinatari către care se pot divulga datele
                  personale colectate:
                </p>

                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>
                    Autoritățile statului (inclusiv autorități fiscale,
                    autorități de protecție a consumatorilor)
                  </li>
                  <li>
                    Furnizorii implicați în mod direct/indirect în procesul de
                    asigurare
                  </li>
                  <li>
                    Prestatori de servicii de marketing, cercetare de piață
                  </li>
                  <li>
                    Instituții, agenții de stat, guvernamentale sau asociații
                    din domeniul asigurărilor
                  </li>
                  <li>
                    Intermediarii implicați în administrarea contractelor de
                    asigurare
                  </li>
                  <li>
                    Instanțele judecătorești sau arbitrale, notari publici,
                    avocați
                  </li>
                  <li>Furnizorilor de servicii de curierat</li>
                  <li>Furnizorilor de servicii de plată/bancare</li>
                </ul>
              </div>

              {/* Data Storage */}
              <div className="bg-blue-50 rounded-lg p-6 mb-8 border-l-4 border-blue-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Stocarea datelor personale
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Ca regulă generală, vom stoca datele dumneavoastră cu caracter
                  personal cât timp aveți un cont în platforma webinsurance.ro.
                  Puteți sa ne solicitați oricând stergerea anumitor informații
                  sau închiderea contului.
                </p>

                <p className="text-gray-700 leading-relaxed">
                  Datele personale vor fi prelucrate cel puțin pe durata de
                  valabilitate a contractului de asigurare, precum și ulterior,
                  pe durata necesara executării obligațiilor contractuale.
                  Datele sunt păstrate pe servere sigure ale furnizorilor noștri
                  de stocare și arhivare date în sisteme care respectă normele
                  de securitate prevazute de GDPR.
                </p>
              </div>

              {/* User Rights */}
              <div className="bg-red-50 rounded-lg p-6 mb-8 border-l-4 border-red-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Drepturile pe care le aveți în ceea ce privește datele
                  dumneavoastră personale
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  În legatura cu prelucrarea datelor cu caracter personal, în
                  baza condițiilor specificate în Regulamentul privind protecția
                  datelor la nivel european 679/2016 va puteți exercita
                  următoarele drepturi:
                </p>

                <div className="space-y-3">
                  <div>
                    <strong className="text-gray-900">
                      1. Dreptul de acces la datele cu caracter personal
                    </strong>
                    <p className="text-gray-700 mt-1">
                      Vă permite sa obțineți din partea noastră o confirmare a
                      faptului că webinsurance.ro prelucrează sau nu date
                      personale care vă privesc.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">
                      2. Dreptul la rectificare
                    </strong>
                    <p className="text-gray-700 mt-1">
                      Presupune dreptul de a solicita rectificarea sau
                      actualizarea datelor cu caracter personal inexacte sau
                      incomplete.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">
                      3. Dreptul la stergerea datelor sau &ldquo;dreptul de a fi
                      uitat&rdquo;
                    </strong>
                    <p className="text-gray-700 mt-1">
                      Presupune dreptul de a solicita stergerea datelor cu
                      caracter personal care vă privesc, în anumite
                      circumstanțe.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">
                      4. Dreptul de a va retrage consițământul
                    </strong>
                    <p className="text-gray-700 mt-1">
                      Consimțământul poate fi retras prin notifcare în orice
                      moment atunci când prelucrarea datelor a fost efectuată pe
                      baza consimțământului dumneavoastră.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">
                      5. Dreptul la restrictionarea prelucrării
                    </strong>
                    <p className="text-gray-700 mt-1">
                      Presupune dreptul de a solicita și de a obține
                      restricționarea prelucrării datelor cu caracter personal.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">
                      6. Dreptul la portabilitatea datelor
                    </strong>
                    <p className="text-gray-700 mt-1">
                      Presupune dreptul de a primi datele cu caracter personal
                      care vă privesc și pe care ni le-ați furnizat.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">
                      7. Dreptul la opoziție
                    </strong>
                    <p className="text-gray-700 mt-1">
                      Presupune ca în orice moment aveți dreptul de a vă opune
                      prelucrării datelor cu caracter personal.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">
                      8. Dreptul de a depune o plângere
                    </strong>
                    <p className="text-gray-700 mt-1">
                      Puteți depune o plângere la noi în scris, inclusiv pe
                      email, la adresa{' '}
                      <a
                        href="mailto:contact@webinsurance.ro"
                        className="text-primary-600"
                      >
                        contact@webinsurance.ro
                      </a>{' '}
                      sau la Autoritatea Națională de Supraveghere a Prelucrării
                      Datelor cu Caracter Personal.
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Ne puteți contacta:
                </h2>

                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>
                    Prin e-mail la adresa:{' '}
                    <strong>contact@webinsurance.ro</strong>
                  </li>
                  <li>
                    Personal sau printr-o cerere transmisă la adresa{' '}
                    <strong> Str. Sub Cetate, nr. 15A, Floresti, Cluj</strong>
                  </li>
                  <li>
                    Telefonic la numărul: <strong>0724906906</strong>
                  </li>
                </ul>
              </div>

              {/* Important Notes */}
              <div className="bg-yellow-50 rounded-lg p-6 mb-8 border-l-4 border-yellow-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Informații importante
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Important:</strong> În cazul în care în vederea
                  încheierii unui contract de asigurare ne transmiteți și datele
                  cu caracter personal ale altei persoane, aveți obligația
                  legală de a avea consimțământul persoanei respective. De
                  asemenea, aveți obligația de a comunica prezenta informare
                  persoanei respective în termen de maxim 1 lună de la data
                  furnizării datelor cu caracter personal.
                </p>

                <p className="text-gray-700 leading-relaxed">
                  <strong>
                    *În cazul în care datele cu caracter personal sunt ale unui
                    minor, părintele sau tutorele semnează Informarea.
                  </strong>
                </p>
              </div>

              {/* Policy Updates */}
              <div className="bg-blue-50 rounded-lg p-6 mb-8 border-l-4 border-blue-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Actualizarea prezentei Politici de prelucrare a datelor cu
                  caracter personal
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Prezenta Notificare privind prelucrarea datelor cu caracter
                  personal se supune unor revizuiri periodice. Pentru a fi
                  informat cu privire la eventuale modificări importante care
                  pot avea un impact asupra prelucrării datelor dumneavoastră cu
                  caracter personal, va rugăm să consultați periodic pagina web
                  webinsurance.ro
                </p>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Cea mai recentă actualizare a prezentei Notificări privind
                  prelucrarea datelor cu caracter personal s-a efectuat la data
                  de <strong>26.09.2024</strong>.
                </p>

                <p className="text-gray-700 leading-relaxed font-medium">
                  Navigarea pe site-ul nostru este posibilă doar cu acceptarea
                  &ldquo;Politicii de confidențialitate si prelucrare a datelor
                  cu caracter personal&rdquo;, &ldquo;Politicii de
                  cookies&rdquo; și a &ldquo;Termenilor și condițiilor&rdquo;.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
