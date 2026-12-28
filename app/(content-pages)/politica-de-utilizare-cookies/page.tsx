import { AdjustmentsVerticalIcon } from '@heroicons/react/24/outline';
import { Metadata } from 'next';

import PageHeader from '@/components/layout/PageHeader';

export const metadata: Metadata = {
  title:
    'Politica de utilizare a cookie-urilor - WebInsurance | Asigurări online',
  description:
    'Politica de utilizare a cookie-urilor pentru site-ul WebInsurance. Informații despre tipurile de cookie-uri și modul de gestionare a acestora.',
  keywords: 'cookie-uri, politica cookie, confidențialitate, asigurări online',
  openGraph: {
    title: 'Politica de utilizare a Cookie-urilor - WebInsurance',
    description:
      'Politica de utilizare a cookie-urilor pentru site-ul WebInsurance.',
    type: 'website',
    url: 'https://webinsurance.ro/politica-de-utilizare-cookies',
  },
};

export default function CookiesPolicyPage() {
  return (
    <>
      <PageHeader
        icon={AdjustmentsVerticalIcon}
        title="Politica de utilizare a cookie-urilor"
        description="Informații despre modul în care utilizăm cookie-urile pentru a îmbunătăți experiența dumneavoastră"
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
                  Ce sunt cookie-urile?
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Cookie-ul este un fișier de mici dimensiuni, format din litere
                  și numere, care va fi stocat pe computerul, terminalul mobil
                  sau alte echipamente ale unui utilizator de pe care se
                  accesează internetul. Cookie-ul este instalat prin solicitarea
                  emisă de către terminalul utilizatorului către un server
                  webinsurance.ro sau către un server al unei terțe părți.
                </p>

                <p className="text-gray-700 leading-relaxed">
                  Aceste fișiere fac posibilă în principal recunoașterea
                  terminalului utilizatorului și prezentarea conținutului
                  într-un mod relevant, adaptat preferințelor utilizatorului.
                </p>
              </div>

              {/* Purpose of Cookies */}
              <div className="bg-green-50 rounded-lg p-6 mb-8 border-l-4 border-green-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Scopul cookie-urilor
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Cookie-urile asigură utilizatorilor o experiență plăcută de
                  navigare și susțin eforturile webinsurance.ro pentru a oferi
                  servicii mai adaptate utilizatorilor, ex: – preferințele în
                  materie de confidențialitate online, coșul de cumpărături sau
                  publicitate relevantă. De asemenea, sunt utilizate în
                  pregătirea unor statistici anonime agregate care ne ajută să
                  înțelegem cum un utilizator beneficiază de paginile noastre de
                  internet, permițându-ne îmbunătățirea structurii și
                  conținutului lor, fără a permite identificarea personală a
                  utilizatorului.
                </p>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Cookie-urile sunt folosite pentru următoarele scopuri:
                </p>

                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>De funcționare a site-ului</li>
                  <li>De analiză a comportamentului vizitatorilor site-ului</li>
                  <li>Pentru publicitate online</li>
                </ul>
              </div>

              {/* Technology Information */}
              <div className="bg-purple-50 rounded-lg p-6 mb-8 border-l-4 border-purple-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Tehnologia cookie-urilor
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Aceasta tehnologie de stocare automata a datelor este foarte
                  raspandita si se foloseste pentru a colecta informatii precum
                  tipul de browser si sistemul de operare, pagina sursa,
                  denumirea domeniului din care vizitatorul s-a conectat la
                  site-ul webinsurance.ro etc, cu scopul de a veni în
                  întampinarea nevoilor clientilor nostrii, întelegand cum
                  acestia folosesc pagina web.
                </p>

                <p className="text-gray-700 leading-relaxed">
                  Tehnologia cookies ne ajuta sa adaptăm conținutul website-ului
                  în funcție de preferințele dumneavoastră, îmbunătățind astfel
                  calitatea serviciilor noastre și dezvoltarea altora noi.
                </p>
              </div>

              {/* Personalization */}
              <div className="bg-yellow-50 rounded-lg p-6 mb-8 border-l-4 border-yellow-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Personalizarea experienței
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Stocarea de cookies pe calculatorul dumneavoastră ne oferă o
                  modalitate usoară și convenabilă pentru a personaliza sau a
                  îmbunătăți experiența dumneavoastră pe site-urile noastre și
                  pentru a face următoarea vizită mai plăcută. Prin folosirea
                  acestora se poate face legatura între informațiile conținute
                  într-un cookie și informațiile dumneavoastră cu caracter
                  personal colectate prin alte mijloace (de exemplu, formularele
                  de înregistrare).
                </p>

                <p className="text-gray-700 leading-relaxed">
                  De asemenea, folosim cookie-uri pentru preferințele dvs,
                  pentru a vă arăta pagina corectă în funcție de acestea și
                  ținem minte aceste setări pentru data viitoare când vizitați
                  webinsurance.ro.
                </p>
              </div>

              {/* Technical Cookies */}
              <div className="bg-red-50 rounded-lg p-6 mb-8 border-l-4 border-red-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Cookie-uri tehnice
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Cookie-urile tehnice sunt strict necesare pentru ca site-ul
                  nostru să funcționeze corect. Acestea se folosesc pentru a
                  ține minte câmpurile pe care le completați într-un formular.
                  Aceste cookie-uri nu pot fi dezactivate și, fiind strict
                  necesare pentru furnizarea serviciului pe care îl soliciți,
                  nu necesită consimțământul tău.
                </p>

                <p className="text-gray-700 leading-relaxed">
                  Îți poți gestiona opțiunile pentru celelalte
                  categorii din „Preferințe cookie-uri”, în subsolul paginii,
                  sau din setările browserului.
                </p>
              </div>

              {/* Cookie Management */}
              <div className="bg-blue-50 rounded-lg p-6 mb-8 border-l-4 border-blue-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Gestionarea cookie-urilor
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Puteți în orice moment modifica setările dumneavoastră cookie
                  (de exemplu, sa fiți alertați atunci când cookie-urile sunt
                  trimise către computerul dumneavoastră).
                </p>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Daca faceți acest lucru, va rugăm sa aveți în vedere faptul că
                  este posibil să nu vă puteți înregistra pe site-ul nostru sau
                  să folosiți alte funcții care necesită înregistrarea sau
                  colectarea de informații.
                </p>

                <p className="text-gray-700 leading-relaxed">
                  Orice modificări la setările dumneavoastră cookie vor fi
                  salvate pană cand decideți să faceți modificări suplimentare,
                  în cazul în care nu mai doriți acest lucru. Rețineți că puteți
                  accesa această pagină și link-ul în orice moment, facând click
                  pe “Politica de cookies”.
                </p>
              </div>

              {/* Types of Cookies */}
              <div className="bg-blue-50 rounded-lg p-6 mb-8 border-l-4 border-blue-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Tipuri de cookie-uri
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Există doua tipuri de cookie-uri: cele primare care sunt
                  setate de domeniul site-ului afișat în bara de adrese și cele
                  terță parte care provin din alte surse de domenii, care inlcud
                  elemente cum ar fi anunțuri sau imagini, încorporate în prima
                  pagină.
                </p>

                <div className="space-y-4">
                  <div>
                    <strong className="text-gray-900">
                      Cookie-urile necesare
                    </strong>
                    <p className="text-gray-700 mt-1">
                      Sunt esențiale pentru operarea unui site web. Fără
                      acestea, site-ul nu va putea funcționa corect.
                    </p>
                  </div>

                  <div>
                    <strong className="text-gray-900">
                      Cookie-urile funcționale
                    </strong>
                    <p className="text-gray-700 mt-1">
                      Sunt acelea care sunt setate pentru a îmbunătăți
                      funcționalitatea site-ului. De exemplu, Cookie-urile care
                      amintesc conținutul pe care l-ați vizionat anterior pe
                      acest site sau adresa de e-mail și parola furnizate la
                      înregistrare în timpul unei vizite anterioare pe acest
                      site.
                    </p>
                  </div>
                </div>
              </div>

              {/* Cookies Used on Site */}
              <div className="bg-orange-50 rounded-lg p-6 mb-8 border-l-4 border-orange-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Cookie-uri utilizate pe site-ul webinsurance.ro
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  O vizită pe site-ul webinsurance.ro poate plasa următoarele
                  tipuri de cookie-uri:
                </p>

                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
                  <li>
                    Cookie-uri strict necesare pentru funcționarea site-ului
                  </li>
                  <li>Cookie-uri de analiză</li>
                  <li>Cookie-uri pentru publicitate</li>
                </ul>

                <p className="text-gray-700 leading-relaxed">
                  Cookie-urile și/sau tehnologiile similare strict necesare care
                  sunt esențiale pentru buna funcționare a site-ului, fiind
                  setate pe dispozitivul dumneavoastră la accesarea site-ului
                  sau în urma acțiunilor efectuate în site, după caz. Puteți
                  seta browser-ul dumneavoastră pentru a bloca cookie-urile,
                  însă în acest caz anumite secțiuni ale site-ului nu vor
                  funcționa corect.
                </p>
              </div>

              {/* Specific Cookies */}
              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Cookie-uri specifice utilizate
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  In continuare gasiti cu titlu exemplificativ clasificarea și
                  descrierea unor Cookie-uri folosite pe acest website:
                </p>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-gray-300 text-gray-900">
                        <th className="py-2 pr-4 font-semibold">Nume</th>
                        <th className="py-2 pr-4 font-semibold">Tip</th>
                        <th className="py-2 pr-4 font-semibold">Scop</th>
                        <th className="py-2 font-semibold">Durată</th>
                      </tr>
                    </thead>

                    <tbody className="text-gray-700">
                      <tr className="border-b border-gray-200">
                        <td className="py-2 pr-4 font-mono text-xs">
                          access_token
                        </td>
                        <td className="py-2 pr-4">First party, necesar</td>
                        <td className="py-2 pr-4">
                          Te menține autentificat în contul tău
                        </td>
                        <td className="py-2">7 zile</td>
                      </tr>

                      <tr className="border-b border-gray-200">
                        <td className="py-2 pr-4 font-mono text-xs">
                          pending_token
                        </td>
                        <td className="py-2 pr-4">First party, necesar</td>
                        <td className="py-2 pr-4">
                          Finalizarea autentificării în doi pași și resetarea
                          parolei
                        </td>
                        <td className="py-2">7 zile</td>
                      </tr>

                      <tr>
                        <td className="py-2 pr-4 font-mono text-xs">
                          webinsurance-cookie-consent
                        </td>
                        <td className="py-2 pr-4">
                          First party, necesar (stocare locală)
                        </td>
                        <td className="py-2 pr-4">
                          Reține chiar opțiunea ta privind cookie-urile, ca să
                          nu fii întrebat la fiecare pagină
                        </td>
                        <td className="py-2">6 luni</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className="text-gray-700 leading-relaxed mt-4">
                  În acest moment site-ul <strong>nu încarcă</strong>{' '}
                  instrumente de analiză sau de publicitate și nu plasează
                  cookie-uri de la terți. Dacă vom adăuga astfel de instrumente,
                  ele vor fi încărcate numai după ce îți dai acordul pentru
                  categoria respectivă, iar tabelul de mai sus va fi actualizat.
                </p>
              </div>

              {/* Browser Settings */}
              <div className="bg-blue-50 rounded-lg p-6 mb-8 border-l-4 border-blue-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Setări browser pentru cookie-uri
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Toate browserele moderne oferă posibilitatea de a schimba
                  setările cookie-urilor. Acestea se găsesc de regula în
                  “opțiuni” sau în meniul de “preferințe” al browserului. Este
                  posibilă setarea din browser pentru ca aceste cookie-uri să nu
                  mai fie acceptate, sau browserul poate fi setat să accepte
                  cookie-uri doar de la un site anume.
                </p>
              </div>

              {/* Final Note */}
              <div className="bg-green-50 rounded-lg p-6 border-l-4 border-green-500">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Acceptarea cookie-urilor
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Cookie-urile strict necesare sunt plasate fără consimțământ,
                  pentru că fără ele site-ul nu poate funcționa. Pentru orice
                  altă categorie îți cerem acordul printr-un banner, la prima
                  vizită. Până când alegi, nu plasăm cookie-uri de analiză sau
                  de marketing, iar refuzul este la fel de simplu ca acceptarea.
                </p>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Îți poți retrage sau modifica acordul oricând, fără să îți
                  afecteze accesul la site, din linkul{' '}
                  <strong>„Preferințe cookie-uri”</strong> aflat în subsolul
                  fiecărei pagini. Alegerea ta este păstrată 6 luni, după care
                  te vom întreba din nou.
                </p>

                <p className="text-gray-700 leading-relaxed font-medium">
                  Poți folosi site-ul și dacă refuzi cookie-urile opționale.
                  Pentru emiterea unei polițe îți sunt necesare acceptarea
                  „Termenilor și condițiilor” și luarea la cunoștință a
                  „Politicii de confidențialitate și prelucrare a datelor cu
                  caracter personal”.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
