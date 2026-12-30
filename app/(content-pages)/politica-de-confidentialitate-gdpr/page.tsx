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
            <div className="prose prose-lg max-w-none">
              {/* Introduction */}
              <div className="bg-blue-50 rounded-lg p-6 mb-8 border-l-4 border-blue-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Informare privind prelucrarea datelor cu caracter personal
                </h2>

                <p className="text-gray-700 leading-relaxed">
                  Acest formular este întocmit în baza Regulamentului (UE)
                  2016/679 privind prelucrarea datelor cu caracter personal și
                  are ca scop informarea dumneavoastră cu privire la scopurile
                  prelucrării, temeiul juridic și durata prelucrării, precum și
                  drepturile pe care le aveți în legătură cu prelucrarea unor
                  astfel de date.
                </p>
              </div>

              {/* 1. Operatorii de date */}
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                1. Operatorii de date
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Prelucrarea datelor dumneavoastră cu caracter personal se va
                face de către Inter Broker de Asigurare SRL, denumită
                Societatea, persoană juridică română, cu sediul social în
                Oradea, str. Nojoridului nr. 270, județul Bihor, telefon{' '}
                <a href="tel:0259414243" className="text-primary-600">
                  0259414243
                </a>
                , e-mail{' '}
                <a
                  href="mailto:office@euteasigur.ro"
                  className="text-primary-600"
                >
                  office@euteasigur.ro
                </a>
                , înregistrată la ONRC sub nr. J05/1228/2011, CUI 28647300, cod
                RBK-690, în calitate de operator asociat împreună cu societățile
                de asigurare cu care avem încheiat acord de asociere privind
                prelucrarea datelor cu caracter personal (denumiți colectiv
                „Operatori”).
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Pentru mai multe informații referitoare la Operatori, vă rugăm
                să vizitați{' '}
                <a
                  href="https://www.euteasigur.ro/operatori-asociati"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600"
                >
                  www.euteasigur.ro/operatori-asociati
                </a>
                .
              </p>
              <p className="text-gray-700 leading-relaxed mb-8">
                Esența acordului de asociere o reprezintă colaborarea dintre
                Operatori în vederea oferirii de servicii de
                asigurare/reasigurare (emiterea de oferte de asigurare, emiterea
                și administrarea polițelor), conform scopurilor (i), (ii) și (v)
                detaliate mai jos.
              </p>

              {/* 2. Categorii de date */}
              <div className="bg-indigo-50 rounded-lg p-6 mb-8 border-l-4 border-indigo-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  2. Categorii de date cu caracter personal prelucrate
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Operatorii vor prelucra următoarele categorii de date cu
                  caracter personal, constând în, dar fără a se limita la:
                </p>

                <div className="space-y-4">
                  <div>
                    <strong className="text-gray-900">
                      Date personale de identificare
                    </strong>
                    <p className="text-gray-700 mt-1">
                      Ale asiguratului, date privind contractantul și/sau
                      beneficiarii poliței, respectiv plătitorul poliței: nume,
                      prenume, adresă, CNP, cetățenia, datele de contact
                      (numărul de telefon și adresa de e-mail precizate de către
                      persoana vizată), starea civilă, seria și numărul cărții
                      de identitate, pașaportului și/sau permisului de
                      conducere, semnătura olografă sau electronică extinsă,
                      date biometrice.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">
                      Date privind obiectul asigurării
                    </strong>
                    <p className="text-gray-700 mt-1">
                      Informațiile privind bunurile sau persoanele asigurabile
                      ori istoricul de daune, după caz, funcția/ocupația,
                      hobby-urile, informațiile incluse în documentele care
                      atestă dreptul de proprietate asupra bunului pentru care
                      se solicită ofertă de asigurare și în alte documente puse
                      la dispoziție de către persoana vizată pentru evaluarea
                      riscului.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">Date financiare</strong>
                    <p className="text-gray-700 mt-1">
                      Informații legate de contul bancar, venituri, facilități
                      fiscale sau beneficii sociale, obligații fiscale, venituri
                      din alte surse.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">
                      Date cu caracter personal privind sănătatea
                    </strong>
                    <p className="text-gray-700 mt-1">
                      Date privind starea de sănătate fizică și psihică sau
                      afecțiunile medicale declarate în chestionarele medicale
                      și care rezultă din analizele medicale efectuate la
                      încheierea unui contract de asigurare, datele medicale
                      colectate de la furnizorii de servicii medicale pentru
                      decontarea serviciilor accesate de către asigurat, precum
                      și cele colectate în procesul de despăgubire în cazul unui
                      eveniment asigurat.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">
                      Informații cu privire la locația, imaginea și
                      înregistrările audio-video ale persoanelor fizice
                    </strong>
                    <p className="text-gray-700 mt-1">
                      Înregistrările video captate de camerele de supraveghere
                      instalate la sediile operatorilor, înregistrările audio
                      ale convorbirilor telefonice din call-center, adresa IP
                      captată la utilizarea website-urilor și aplicațiilor
                      operatorilor.
                    </p>
                  </div>
                </div>
              </div>

              {/* 3. Scopurile prelucrării */}
              <div className="bg-blue-50 rounded-lg p-6 mb-8 border-l-4 border-blue-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  3. Scopurile prelucrării datelor personale
                </h2>

                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>
                    <strong className="text-gray-900">
                      (i) „Scop ofertare/emitere contract asigurări”
                    </strong>{' '}
                    – cotații, managementul riscului, ofertare, emitere polițe;
                  </li>
                  <li>
                    <strong className="text-gray-900">
                      (ii) „Scop administrare polițe de asigurare, asistență la
                      daune și consultanță”
                    </strong>{' '}
                    – informare scadențe și expirări, oferte de reînnoire,
                    asistență la instrumentarea și soluționarea daunelor,
                    exercitarea dreptului de regres, acțiuni de recuperare a
                    creanțelor etc.;
                  </li>
                  <li>
                    <strong className="text-gray-900">
                      (iii) „Scop comunicări comerciale”
                    </strong>{' '}
                    – transmiterea de comunicări comerciale cu privire la
                    ofertele, promoțiile, produsele și serviciile oferite de
                    către Societate;
                  </li>
                  <li>
                    <strong className="text-gray-900">
                      (iv) „Asigurarea măsurilor de securitate necesare”
                    </strong>{' '}
                    – supraveghere audio-video;
                  </li>
                  <li>
                    <strong className="text-gray-900">
                      (v) „Îndeplinirea unor obligații legale și cerințe ASF sau
                      ale altor autorități”
                    </strong>
                    .
                  </li>
                </ul>
              </div>

              {/* 4. Temeiul juridic */}
              <div className="bg-green-50 rounded-lg p-6 mb-8 border-l-4 border-green-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  4. Temeiul juridic al prelucrării
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Temeiul juridic al colectării și prelucrării datelor cu
                  caracter personal îl poate reprezenta, după caz:
                </p>

                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>
                    Contractul de asigurare/polița de asigurare la care persoana
                    vizată este parte sau cererea expresă a persoanei vizate
                    pentru a obține o ofertă de asigurare prin intermediul
                    Societății și/sau emiterea poliței de asigurare de către
                    Operatori;
                  </li>
                  <li>Îndeplinirea obligațiilor legale de către Societate;</li>
                  <li>
                    Îndeplinirea intereselor legitime ale Societății și
                    operatorilor asociați în contextul desfășurării obiectului
                    de activitate;
                  </li>
                  <li>
                    Consimțământul persoanei vizate pentru marketing și/sau
                    pentru prelucrarea unor date sensibile și/sau profilare.
                  </li>
                </ul>
              </div>

              {/* 5. Transferul datelor */}
              <div className="bg-orange-50 rounded-lg p-6 mb-8 border-l-4 border-orange-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  5. Transferul datelor cu caracter personal
                </h2>

                <p className="text-gray-700 leading-relaxed">
                  Datele cu caracter personal pot fi transferate, în funcție de
                  tipurile de asigurări pe care le vom intermedia pentru
                  dumneavoastră, către: autorități de stat, PAID (în cazul
                  asigurării obligatorii a locuinței), furnizori implicați în
                  mod direct/indirect în procesul de ofertare, emitere,
                  administrare a polițelor de asigurare și oferire a asistenței
                  la daune (societăți de asigurare-reasigurare din România sau
                  din Uniunea Europeană, precum și alte companii din grupul din
                  care acestea fac parte, societăți de prestări servicii în
                  cazul unor eventuale daune, societăți de arhivare, furnizori
                  de servicii IT și de call-center, firme de curierat, cabinete
                  de avocatură, unități reparatoare, clinici etc.).
                </p>
              </div>

              {/* 6. Durata de stocare */}
              <div className="bg-purple-50 rounded-lg p-6 mb-8 border-l-4 border-purple-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  6. Durata de stocare a datelor
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Datele vor fi stocate/arhivate de către Societate astfel:
                </p>

                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>
                    Pentru „Scop ofertare contract asigurări”: pe o perioadă de
                    90 de zile pentru asigurările generale și 6 luni pentru
                    asigurările de viață și sănătate, de la data
                    emiterii/semnării ofertei sau până la retragerea
                    consimțământului dumneavoastră;
                  </li>
                  <li>
                    Pentru „Scop administrare polițe de asigurare, asistență la
                    daune și consultanță”: pe perioada de valabilitate a
                    poliței, plus încă 10 ani de la încetarea ei sau 10 ani de
                    la deschiderea dosarului de daună.
                  </li>
                </ul>
              </div>

              {/* 7. Drepturile persoanei vizate */}
              <div className="bg-red-50 rounded-lg p-6 mb-8 border-l-4 border-red-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  7. Drepturile persoanei vizate
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Vă informăm că aveți, cumulat, următoarele drepturi cu privire
                  la date în relația dintre dumneavoastră și „Operatori”:
                </p>

                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>dreptul de acces;</li>
                  <li>dreptul la rectificare;</li>
                  <li>
                    dreptul la ștergerea datelor („dreptul de a fi uitat”);
                  </li>
                  <li>dreptul de a retrage consimțământul;</li>
                  <li>dreptul la portabilitatea datelor;</li>
                  <li>dreptul la restricționarea prelucrării;</li>
                  <li>dreptul de a vă opune prelucrării;</li>
                  <li>
                    dreptul de a nu face obiectul unei decizii bazate exclusiv
                    pe prelucrarea automată a datelor dumneavoastră, inclusiv
                    crearea de profiluri care produc efecte juridice sau care vă
                    afectează semnificativ;
                  </li>
                  <li>
                    dreptul de a depune o plângere la Societate, la operatorii
                    asociați sau la ANSPDCP;
                  </li>
                  <li>dreptul de a vă adresa în justiție.</li>
                </ul>
              </div>

              {/* 8. Transmiterea datelor altor persoane */}
              <div className="bg-yellow-50 rounded-lg p-6 mb-8 border-l-4 border-yellow-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  8. Transmiterea datelor altor persoane
                </h2>

                <p className="text-gray-700 leading-relaxed">
                  <strong className="text-gray-900">Important:</strong> În cazul
                  în care, în vederea încheierii unui contract de asigurare prin
                  Inter Broker de Asigurare SRL, ne transmiteți și datele cu
                  caracter personal ale altei persoane, aveți obligația de a
                  comunica prezenta informare persoanei respective și de a
                  obține acordul acesteia în cazurile aplicabile, în termen de
                  maximum 1 lună de la data furnizării datelor cu caracter
                  personal. În cazul în care datele cu caracter personal
                  comunicate sunt ale unui minor, părintele sau tutorele va fi
                  cel informat.
                </p>
              </div>

              {/* 9. Modalități de exercitare a drepturilor */}
              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  9. Modalități de exercitare a drepturilor și date de contact
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Pentru exercitarea drepturilor enumerate mai sus și pentru
                  detalii suplimentare, puteți contacta Societatea prin
                  intermediul următoarelor modalități:
                </p>

                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>
                    Depunerea unei cereri scrise, datate și semnate, în orice
                    sediu sau punct de lucru;
                  </li>
                  <li>
                    Completarea unei cereri online, accesând{' '}
                    <a
                      href="https://www.euteasigur.ro"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-600"
                    >
                      www.euteasigur.ro
                    </a>
                    , secțiunea „Prelucrarea datelor cu caracter personal”,
                    subsecțiunea „Cereri”;
                  </li>
                  <li>
                    Prin e-mail, la adresa{' '}
                    <a
                      href="mailto:dpo@euteasigur.ro"
                      className="text-primary-600"
                    >
                      dpo@euteasigur.ro
                    </a>
                    ;
                  </li>
                  <li>
                    Prin poștă, la adresa poștală de la sediul societății
                    menționată mai sus.
                  </li>
                </ul>
              </div>

              {/* Final Note */}
              <div className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-500">
                <p className="text-gray-700 leading-relaxed font-medium">
                  Navigarea pe site-ul nostru este posibilă doar cu acceptarea
                  &ldquo;Politicii de confidențialitate și prelucrare a datelor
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
