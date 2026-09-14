import { DocumentTextIcon } from '@heroicons/react/24/outline';
import { Metadata } from 'next';

import PageHeader from '@/components/layout/PageHeader';

export const metadata: Metadata = {
  title: 'Termeni și condiții - Asig24 | Asigurări online',
  description:
    'Termeni și condiții pentru utilizarea platformei Asig24. Informații despre serviciile noastre, drepturi și obligații.',
  keywords:
    'termeni condiții, asigurări online, drepturi utilizator, obligații',
  openGraph: {
    title: 'Termeni și Condiții - Asig24',
    description: 'Termeni și condiții pentru utilizarea platformei Asig24.',
    type: 'website',
    url: 'https://Asig24.ro/termeni-si-conditii',
  },
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <PageHeader
        icon={DocumentTextIcon}
        title="Termeni și Condiții"
        description="Informații importante despre utilizarea platformei Asig24 și serviciile noastre"
        baseColor="blue"
        accentColor="indigo"
      />

      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 sm:p-8 lg:p-10">
            {/* Introduction */}
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed mb-6">
                Acest site este proprietatea Perde P. Carmen-Eliza – Intermediar
                în Asigurări înregistrată la Registrul Comerțului sub C.I.F.
                47728745, având sediul pe Str. Buzau, nr. 14, Cluj-Napoca, Cluj,
                400294, tel. 0741 055 712, email contact@asig24.ro, reprezentata
                de Perde P. Carmen-Eliza înregistrat în Registrul
                Intermediarilor în Asigurări și/sau Reasigurări sub numărul
                RAF94329 ca asistent în brokeraj al INTER Broker de Asigurare
                S.R.L., număr înregistrare Registrul Brokerilor RBK-690.
                Utilizarea site-ului  asig24.ro (inclusiv vizitarea acestuia,
                înregistrarea, folosirea serviciilor oferite de asig24.ro si/sau
                de partenerii săi prin intermediul site-ului  asig24.ro )
                implică acceptarea în totalitate și necondiționat a termenilor
                și condițiilor prezentate mai jos. În cuprinsul acestor Termeni
                și condiții, prin următorii termeni folosiți se va înțelege.
              </p>
              <p className="text-gray-700 leading-relaxed mb-8">
                Utilizarea site-ului asig24.ro (inclusiv vizitarea acestuia,
                înregistrarea, folosirea serviciilor oferite de asig24.ro si/sau
                de partenerii săi prin intermediul site-ului asig24.ro) implică
                acceptarea în totalitate și necondiționat a termenilor și
                condițiilor prezentate mai jos.
              </p>

              {/* Definitions Section */}
              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Definiții
                </h2>

                <div className="space-y-4">
                  <div>
                    <strong className="text-gray-900">Site</strong>
                    <p className="text-gray-700 mt-1">
                      Întreg conținutul ce poate fi accesat la adresa de
                      internet asig24.ro, incluzând dar fără a se limita la
                      totalitatea paginilor generate de browser-ul de internet,
                      a folderelor și a fișierelor (inclusiv text, imagini,
                      scripturi) existente la adresa respectivă.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">Utilizator</strong>
                    <p className="text-gray-700 mt-1">
                      Orice persoană fizică sau juridică care accesează site-ul
                      asig24.ro.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">Vânzător</strong>
                    <p className="text-gray-700 mt-1">
                      Perde P. Carmen-Eliza – Intermediar în Asigurări
                      înregistrată la Registrul Comerțului sub C.I.F. 47728745,
                      având sediul pe Str. Buzau, nr. 14, Cluj-Napoca, Cluj,
                      400294, tel. 0741 055 712, email contact@asig24.ro,
                      reprezentata de Perde P. Carmen-Eliza înregistrat în
                      Registrul Intermediarilor în Asigurări și/sau Reasigurări
                      sub numărul RAF94329 ca asistent în brokeraj al INTER
                      Broker de Asigurare S.R.L., număr înregistrare Registrul
                      Brokerilor RBK-690, reprezentată legal prin Dna. Perde P.
                      Carmen-Eliza în vederea prestării serviciilor de
                      intermediere și vânzare asigurări și a prestării
                      serviciilor de intermediere și vânzare a altor produse
                      conexe (roviniete, asistență rutieră etc) , denumite in
                      continuare “Perde P. Carmen-Eliza” sau “asig24.ro” sau
                      orice partener Perde P. Carmen-Eliza care promovează/vinde
                      bunuri sau servicii prin intermediul site-ului asig24.ro.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">Cumpărător</strong>
                    <p className="text-gray-700 mt-1">
                      Persoană fizică, juridică sau orice entitate juridică care
                      efectuează o comandă prin intermediul site-ului asig24.ro.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">Comandă</strong>
                    <p className="text-gray-700 mt-1">
                      Document electronic ce intervine ca formă de comunicare
                      între vanzător și cumpărător, prin care cumpărătorul
                      transmite vânzătorului, prin intermediul site-ului,
                      intenția sa de a achiziționa asigurări online și/sau
                      produse conexe (viniete, asistență rutieră etc).
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">Specificații</strong>
                    <p className="text-gray-700 mt-1">
                      Toate descrierile și detaliile care țin de produsele de
                      asigurare, respectiv produsele conexe (viniete, asitență
                      rutieră etc) așa cum sunt acestea precizate în comandă sau
                      pe site.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">Cont</strong>
                    <p className="text-gray-700 mt-1">
                      Secțiunea din site protejată printr-o adresă de e-mail și
                      o parolă care permite cumpărătorului transmiterea comenzii
                      și care conține informații despre client / cumpărător.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">Cont</strong>
                    <p className="text-gray-700 mt-1">
                      Secțiunea din site protejată printr-o adresă de e-mail și
                      o parolă care permite cumpărătorului transmiterea comenzii
                      și care conține informații despre client / cumpărător.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">Parolă</strong>
                    <p className="text-gray-700 mt-1">
                      Un șir de caractere folosit pentru identificarea
                      utilizatorului, stabilit de utilizator în scopul obținerii
                      accesului autorizat la serviciile de pe site.  
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">Înregistrare</strong>
                    <p className="text-gray-700 mt-1">
                      Acțiunea realizată de utilizator în cadrul căreia, pe baza
                      unui set de informații introduse de utilizator (nume,
                      prenume, email, parolă), i se va crea un cont
                      pe asig24.ro, ceea ce îi va permite achiziția de asigurari
                      online și / sau produse conexe (viniete, asitență rutieră
                      etc).  
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">Autentificare</strong>
                    <p className="text-gray-700 mt-1">
                      Identificarea pe pagina asig24.ro a utilizatorului
                      respectiv, prin introducerea adresei de email și a
                      parolei, folosite la crearea contului, în momentul în care
                      și l-a creat personal sau i-a fost creat automat în urma
                      acordului dat la momentul emiterii primei polițe de
                      asigurare achiziționate pe site.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">
                      Contract la distanță -
                    </strong>
                    <p className="text-gray-700 mt-1">
                      Contractul de furnizare de servicii financiare încheiat
                      între prestatorul de servicii și asigurat, în cadrul unui
                      sistem de vânzare la distanță sau al unui sistem de
                      furnizare de servicii organizat de către prestatorul de
                      servicii care utilizează în mod exclusiv, înainte și la
                      încheierea acestui contract, una sau mai multe tehnici de
                      comunicație la distanță.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">Calcul/Calculație</strong>
                    <p className="text-gray-700 mt-1">
                      Calcularea estimativă a prețului asigurării sau a prețului
                      produsului conex (vinietă, asistență rutieră etc) pe baza
                      datelor oferite de utilizator, fară a fi necesară
                      autentificarea acestuia.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">Ofertă</strong>
                    <p className="text-gray-700 mt-1">
                      documentul emis de Perde P. Carmen-Eliza, în baza
                      informațiilor necesare încheierii unui contract de
                      asigurare, furnizate de utilizator, care conține
                      informațiie prevăzute de Norma 15/2015.
                    </p>
                  </div>
                </div>
              </div>

              {/* Security Section */}
              <div className="bg-blue-50 rounded-lg p-6 mb-8 border-l-4 border-blue-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Prestarea serviciilor pe cale electronică 
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Site-ul asig24.ro  poate fi folosit doar de persoanele majore
                  și care au capacitatea de a-și exercita drepturile și de a-și
                  asuma obligațiile, savârșind personal acte juridice. Folosirea
                  site-ului este posibilă dacă browserul de internet al
                  utilizatorului are activat Javascript și Cookies. Transferul
                  datelor personale, precum și procesul de autentificare, dacă
                  sunt utilizate, au loc cu ajutorul unor protocoale de
                  securitate care implementează datele transmise conform
                  standardelor acceptate. Accesul utilizatorilor la conturile
                  create este protejat printr-o adresă de mail și o parolă.
                  PERDE P. CARMEN-ELIZA depune toate eforturile pentru a asigura
                  securitatea datelor trimise prin folosirea protocolului de
                  securitate implementat. Cu toate acestea, securitatea datelor
                  transferate nu poate fi garantată. De aceea, PERDE P.
                  CARMEN-ELIZA, deși a implementat măsuri rezonabile de
                  securizare a datelor personale, nu poate garanta securitatea
                  absolută a acestora. PERDE P. CARMEN-ELIZA nu poate garanta ca
                  informația pe care utilizatorul o primește sau o trimite
                  folosind serviciile oferite prin intermediul site-ului este la
                  adapostul infracțiunilor cibernetice. Pe durata transmiterii
                  informației prin Internet, terțe persoane ar putea sa o
                  intercepteze. PERDE P. CARMEN-ELIZA iși declină orice
                  responsabilitate pentru eventualele prejudicii aduse
                  utilizatorilor sau terților prin folosirea neautorizată a
                  informațiilor de pe site. Ca utilizator, ai obligația de a
                  păstra Parola într-un loc sigur, fără posibilitatea de a fi
                  folosită de persoane neautorizate. PERDE P. CARMEN-ELIZA nu
                  iși asumă răspunderea pentru eventualele daune provocate de
                  transmiterea de către Utilizator a parolei și a adresei de
                  mail catre terțe persoane. Ești integral responsabil de
                  informațiile transmise, folosind emailul și parola aferentă.
                </p>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Totodată, ai posibilitatea de a încheia în orice moment
                  utilizarea serviciilor furnizate de PERDE P. CARMEN-ELIZA pe
                  cale electronică.
                </p>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Drepturile de autor asupra întregului conținut al site-ului
                  aparțin PERDE P. CARMEN-ELIZA . Copierea sau reproducerea
                  acestuia fără acordul scris al PERDE P. CARMEN-ELIZA este
                  strict interzisă și este supusă sancțiunilor prevazute de
                  Legea nr. 8/1996. În cazul în care în cuprinsul
                  site-ului asig24.ro sunt efectuate referiri către un conținut
                  extern, drepturile de autor aparțin persoanei sau persoanelor
                  indicate în respectivul conținut, conform legii aplicabile.
                </p>

                <p className="text-gray-700 leading-relaxed">
                  PERDE P. CARMEN-ELIZA nu este responsabil pentru
                  imposibilitatea de a se conforma obligațiilor prevăzute în
                  prezentele condiții și termeni de utilizare a site-ului ca
                  rezultat al unei cauze aflate în afara controlului sau, cum ar
                  fi cazul fortuit sau forță majoră, ori situațiile în care o
                  terță parte nu iși îndeplinește sau iși indeplinește
                  necorespunzător obligațiile și aceasta afectează modul în care
                  sunt oferite serviciile prin intermediul site-ului asig24.ro.
                  Prin accesarea acestui site, accepți ca acest contract care
                  reglementează condițiile de utilizare a site-ului și orice
                  litigiu legat de el sunt guvernate și interpretate în
                  concordanță cu legile române, iar tu, în calitate de
                  utilizator, admiți să te supui jurisdicției exclusive a
                  instanțelor judecătorești de pe teritoriul României.
                </p>
              </div>

              {/* User Rights */}
              <div className="bg-green-50 rounded-lg p-6 mb-8 border-l-4 border-green-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Drepturile utilizatorului
                </h2>

                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>De a avea acces gratuit la site-ul asig24.ro</li>
                  <li>
                    De a fi informat asupra tuturor detaliilor pe care le
                    solicită referitoare la serviciile oferite de PERDE P.
                    CARMEN-ELIZA prin intermediul site-ului asig24.ro
                  </li>
                </ul>
              </div>

              {/* User Obligations */}
              <div className="bg-yellow-50 rounded-lg p-6 mb-8 border-l-4 border-yellow-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Obligațiile utilizatorului
                </h2>

                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>
                    Utilizatorul va folosi site-ul numai în scopuri legale și în
                    condiții de corectudine
                  </li>
                  <li>
                    Nu va modifica, transmite, publica, reproduce, acorda
                    licențe, crea produse derivate, transfera sau vinde orice
                    fel de informație sau servicii obținute de pe sau prin
                    intermediul acestui site
                  </li>
                  <li>
                    Nu va folosi serviciul oferit prin intermediul acestui site
                    pentru a transmite sau a recepționa materiale care au un
                    conținut ilegal, imoral, obscen, vulgar, defaimător sau
                    amenințător
                  </li>
                  <li>
                    Nu va desfăsura activitatea de cracking sau hacking, sau a
                    atacurilor de tipul &ldquo;Denial of Service&rdquo;, precum
                    și orice activitate care contravine politicilor general
                    acceptate de acces la Internet
                  </li>
                </ul>
              </div>

              {/* Payment Conditions */}
              <div className="bg-purple-50 rounded-lg p-6 mb-8 border-l-4 border-purple-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Condiții de plată
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Contractul de asigurare intră în vigoare la data stabilită de
                  părți. Cu toate acestea, contractul de asigurare nu poate
                  întra în vigoare înainte de data la care prima/prima rată din
                  prima de asigurare este încasată de asigurator, ori din
                  momentul confirmării plății de către organismul bancar (pentru
                  plata online).
                </p>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Utilizatorul va plăti prima de asigurare stabilită prin
                  contractul de asigurare. Prima de asigurare se achita în RON
                  și nu este purtatoare de TVA. Prima de asigurare reprezinta
                  prețul final plătit de utilizator pentru a beneficia de
                  contractul de asigurare.
                </p>

                <p className="text-gray-700 leading-relaxed">
                  Utilizatorul va suporta doar costurile aferente folosirii de
                  către el a paginii de internet (plata furnizorului de
                  internet, costurile cu energia electrică aferentă etc.).
                  Utilizatorul nu va suporta alte costuri suplimentare legate de
                  încheierea contractului de asigurare.
                </p>
              </div>

              {/* Payment Method */}
              <div className="bg-indigo-50 rounded-lg p-6 mb-8 border-l-4 border-indigo-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Modalitatea de plată și livrare
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Plata pe site-ul asig24.ro se poate face doar online cu
                  cardul. Pentru efectuarea plății online, Utilizatorul este
                  direcționat pe pagina securizata de internet a procesatorului
                  de plăți online, unde are loc autorizarea tranzacției.
                </p>

                <p className="text-gray-700 leading-relaxed">
                  Plățile cu cardul sunt procesate prin intermediul operatorului
                  BT.
                </p>
              </div>

              {/* Cancellation */}
              <div className="bg-red-50 rounded-lg p-6 mb-8 border-l-4 border-red-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Condiții de denunțare
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Utilizatorul poate denunța contractul de asigurare în cazurile
                  și în condițiile prevăzute de contractul de asigurare
                  respectiv. Utilizatorul are dreptul de a denunța contractele
                  de asigurare facultativă în termen de 14 zile calendaristice
                  de la încheierea contractului/primirea poliței și a
                  condițiilor contractuale, fără penalități și fără a fi
                  necesară invocarea vreunui motiv.
                </p>

                <p className="text-gray-700 leading-relaxed">
                  Solicitarea renunțării la un contract intrat in valabilitate
                  se face prin trimiterea unei cereri de reziliere prin
                  intermediul e-mailului la adresa contact@asig24.ro. Termenul
                  de restituire a primelor de asigurare în cazul
                  polițelor/contractelor de asigurare este de 30 de zile
                  calendaristice de la primirea notificării denunțării de către
                  utilizator.
                </p>
              </div>

              {/* Modifications */}
              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Modificarea termenilor și condițiilor
                </h2>

                <p className="text-gray-700 leading-relaxed">
                  Modificarea termenilor și condițiilor. PERDE P. CARMEN-ELIZA
                  poate modifica prezentele condiții la anumite intervale de
                  timp. Aceste modificări vor fi aduse la cunostința
                  utilizatorului prin intermediul site-ului asig24.ro, fără a fi
                  necesară vreo altă modalitate de notificare. Modificările
                  făcute astfel sunt socotite a fi acceptate de către utilizator
                  dacă acesta continuă să folosească serviciul după afisarea lor
                  pe site. Vizitarea în continuare a acestui site presupune ca
                  ai citit și că ești în totalitate de acord cu termenii și
                  condițiile de utilizare de mai sus.{' '}
                </p>
              </div>

              {/* Final Note */}
              <div className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-500">
                <p className="text-gray-700 leading-relaxed font-medium">
                  Vizitarea în continuare a acestui site presupune ca ai citit
                  și că ești în totalitate de acord cu termenii și condițiile de
                  utilizare de mai sus.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
