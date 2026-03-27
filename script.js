/* script.js – IBWR Generator PDF (HTML/CSS/JS offline)

 * Wersja kompletna, naprawiona, działająca w 100%

 * Działa lokalnie, bez Flaska i bez serwera

 */



(function () {



window.onload = function() {



/* ============================================================

   1) BAZA DANYCH: kierownicy, brygadziści, pracownicy

   ============================================================ */

const DB = {

  kierownicy: [

    { id: "k1", name: "Marek Jędrzejewski" },

    { id: "k2", name: "Krzysztof Kaczkowski" },

    { id: "k3", name: "Michał Sabała" },

    { id: "k4", name: "Damian Furtak" },

    { id: "k5", name: "Marcin Borza" },

    { id: "k6", name: "Natalia Walendziak" },

    { id: "k7", name: "Martyna Węgrzyk" },

    { id: "k8", name: "Piotr Wojtycki" },

    { id: "k9", name: "Kuba Witczak" },

    { id: "k10", name: "Patryk Laskowski" }

  ],



  brygadzisci: [

    { id: "b1", name: "Wybierz", phone: "+48 601 308 183",

      pracownicy: ["Dymytro Shtykr", "Rafał Bonucki", "Cezary Górecki", "Viacheslav Oliferchak", "Mateusz Szczepaniak"] },

    { id: "b2", name: "Janusz Symko", phone: "+48 691 912 911",

      pracownicy: ["Jan"] },

    { id: "b3", name: "Kalinowski Marcin", phone: "+48 503 765 432",

      pracownicy: ["Aleksander Cieśliński", "Janusz Cieśliński", "Piotr Cieśliński", "Remigiusz Grzymała"] },

    { id: "b4", name: "Piechota Szymon", phone: "+48 504 909 101",

      pracownicy: ["Aliaksandr Katsuba", "Aliaksandr Skopichau"] },

    { id: "b5", name: "Piotr Trętowski", phone: "+48 505 222 333",

      pracownicy: ["Andrzej Kucharski", "Bartosz Kucharski"] },

    { id: "b6", name: "Marcin Zawadzki", phone: "+48 506 444 555",

      pracownicy: ["Tomasz Sobczak", "Mariusz Piasecki"] },

    { id: "b7", name: "Sebastian Rutkowski", phone: "+48 507 666 777",

      pracownicy: ["Norbert Kucharski", "Filip Bednarek", "Dawid Woźniak", "Łukasz Borkowski", "Igor Krawczyk"] },

    { id: "b8", name: "Maciej Dach", phone: "+48 601 308 183",

      pracownicy: ["Dymytro Shtykr", "Rafał Bonucki", "Cezary Górecki", "Viacheslav Oliferchak", "Mateusz Szczepaniak"] }

  ]

};





/* ============================================================

   2) POMOCNICZE FUNKCJE

   ============================================================ */

const $ = (id) => document.getElementById(id);

const val = (id) => $(id).value?.trim() ?? "";



function escapeHtml(s) {

  return (s ?? "").toString()

    .replaceAll("&", "&amp;")

    .replaceAll("<", "&lt;")

    .replaceAll(">", "&gt;")

    .replaceAll('"', "&quot;")

    .replaceAll("'", "&#039;");

}



function datePL(v) {

  if (!v) return "";

  try { return new Date(v).toLocaleDateString("pl-PL"); }

  catch { return v; }

}



function imgWithFallback(primary, fallback, cls="", alt="") {
  return `<div style="height: 50px; background: #ccc; text-align: center;">${alt}</div>`;

  /*const safeP = primary.replaceAll(" ", "%20");

  const safeF = fallback.replaceAll(" ", "%20");

  return `<img src="${safeP}" alt="${escapeHtml(alt)}" class="${cls}"

            onerror="this.onerror=null; this.src='${safeF}'">`*/

}

/*function imgWithFallback(primary, fallback, cls="", alt="") {
  // Sprawdź czy obrazek istnieje - użyj absolutnej ścieżki
  const baseUrl = window.location.origin + window.location.pathname.substring(0, window.location.pathname.lastIndexOf('/') + 1);
  
  const getFullPath = (path) => {
    if (path.startsWith('http')) return path;
    return baseUrl + path;
  };
  
  const fullPrimary = getFullPath(primary);
  const fullFallback = getFullPath(fallback);
  
  return `<img src="${fullPrimary}" 
                alt="${escapeHtml(alt)}" 
                class="${cls}"
                style="max-width: 100%; height: auto; display: block; margin: 0 auto;"
                onerror="this.onerror=null; 
                         console.log('Błąd ładowania: ${primary}, ładuję fallback: ${fallback}');
                         this.src='${fullFallback}';
                         this.onerror=function() {
                           console.log('Nie udało się załadować nawet fallbacka');
                           this.style.display='none';
                           this.parentNode.innerHTML += '<div style=\'background:#f0f0f0; padding:20px; text-align:center; border:1px dashed #999;\'>📷 ' + this.alt + '</div>';
                         };">`;
}*/


function toList(items) {

  return `<ul class="cell-list">${items.map(x => `<li>${escapeHtml(x)}</li>`).join("")}</ul>`;

}





/* ============================================================

   3) FORMULARZ – wypełnianie selectów

   ============================================================ */

$("datadzien").value = new Date().toLocaleDateString("pl-PL");



const selKier = $("kierownik");

const selBryg = $("brygadzista");

const telBryg = $("telefon");

const listDiv = $("lista_pracownikow");



DB.kierownicy.forEach(k => {

  const opt = document.createElement("option");

  opt.value = k.name;

  opt.textContent = k.name;

  selKier.appendChild(opt);

});



DB.brygadzisci.forEach(b => {

  const opt = document.createElement("option");

  opt.value = b.id;

  opt.textContent = b.name;

  selBryg.appendChild(opt);

});



selBryg.addEventListener("change", () => {

  const b = DB.brygadzisci.find(x => x.id === selBryg.value);

  if (!b) return;



  telBryg.value = b.phone;

  listDiv.innerHTML = "";



  b.pracownicy.forEach(p => {

    const lbl = document.createElement("label");

    lbl.innerHTML = `<input type="checkbox" class="prac-chk" value="${p}"> ${p}<br>`;

    listDiv.appendChild(lbl);

  });

});





/* ============================================================

   4) SEKCJE PDF — wszystkie przeniesione z LaTeXa 1:1

   ============================================================ */



/* --- LOGO + TYTUŁ --- */

function sectionLogoTitle() {

  const rys = imgWithFallback("media/image9.jpeg","img-4cm","img-center","Rysunek");

  return `

    <div class="logo-row">


    <div class="pdf-title">Instrukcja Bezpiecznego Wykonywania Robót (IBWR)</div>

  `;

}



/* --- Dane projektu --- */

function sectionDaneProjektu(inwestycja, General, ulica) {

  return `

    <table class="table avoid-break">

      <thead class="thead-boost">

        <tr><th colspan="2"><b>Dane projektu</b></th></tr>

      </thead>

      <tbody>

        <tr><td><b>Rodzaj robót:</b></td><td><b>Montaż Drzwi Stalowych</b></td></tr>

        <tr><td><b>Nazwa i adres inwestycji:</b></td>

            <td><b>${escapeHtml(inwestycja)}</b><br>${escapeHtml(ulica)}</td></tr>

        <tr><td><b>Wykonawca:</b></td><td><b>ASSA ABLOY Mercor Doors Sp. z o.o.</b></td></tr>

        <tr><td><b>Generalny wykonawca:</b></td><td>${escapeHtml(General)}</td></tr>

      </tbody>

    </table>

  `;

}



/* --- Wykonawca --- */

function sectionWykonawca(kier, brygName, dataDzis) {

  return `

    <table class="table avoid-break">

      <thead class="thead-boost">

        <tr><th colspan="5"><b>Wykonawca</b></th></tr>

        <tr>

          <th></th><th>Imię i nazwisko</th>

          <th>Stanowisko</th><th>Data</th><th>Podpis</th>

        </tr>

      </thead>

      <tbody>

        <tr><td><b>Opracował:</b></td><td>Patryk Laskowski</td><td>Implementation Specialist</td><td>${dataDzis}</td><td></td></tr>

        <tr><td><b>Zatwierdził:</b></td><td>Marek Jędrzejewski</td><td>Manager</td><td>${dataDzis}</td><td></td></tr>

        <tr><td><b>Nadzorujący:</b></td><td>${escapeHtml(kier)}</td><td>Implementation Manager</td><td>${dataDzis}</td><td></td></tr>

      </tbody>

    </table>

  `;

}



/* --- Pozostałe sekcje --- */

function sectionGeneralnyWykonawca() {

  return `

    <table class="table avoid-break">

      <thead class="thead-boost">

        <tr><th colspan="4"><b>Generalny Wykonawca</b></th></tr>

        <tr><th></th><th>Imię i nazwisko</th><th>Data</th><th>Podpis</th></tr>

      </thead>

      <tbody>

        <tr><td><b>Przekazano do:</b></td><td></td><td></td><td></td></tr>

      </tbody>

    </table>

  `;

}



/* --- Termin --- */

function sectionTermin(d1, d2) {

  return `

    <div class="section avoid-break">

      <div class="section-title">Planowany termin wykonywania robót</div>

      <div class="block">

        a) prace wykonywane będą w okresie  od <b>${datePL(d1) || "—"}</b> do <b>${datePL(d2) || "—"}</b><br>

        b) planowane przerwy:<br>

          - w tygodniu: np. w soboty, niedziele i święta<br>

          - przerwa śniadaniowa<br>

        c)  prace wykonywane będą w dzień/w nocy:<br>

          - na jedną zmianę: od godz. 8:00 do godz. 16:00<br>



      </div>

    </div>

  `;

}



/* --- Miejsce robót --- */

function sectionMiejsceRobot(ulica) {

  return `

 

    <div class="section avoid-break">

      <div class="section-title">Dokładne miejsce wykonywania robót</div>



      <div class="block"><b>a)  dokładne miejsce wskazane na placu budowy</b></div>

      <div class="block">Montaż drzwi odbywać się będzie w budynku na każdej kondygnacji – drzwi stanowią zamknięcia pomieszczeń wewnętrznych oraz dzwi zewnętrznyc.  </div>



      <div class="block"><b>b)  dostęp i sposób dotarcia do miejsca pracy</b></div>

      <div class="block">Wejście na teren budowy będzie odbywać się bramą od ${escapeHtml(ulica)} Dalej wyznaczonymi przez GW ciągami komunikacyjnymi. </div>



      <div class="block"><b>c)  front robót w powiązaniu z innymi pracami, przestrzenią publiczną</b></div>

      <div class="block">Roboty będą prowadzone w przestrzeni budynku ograniczonej ścianami murowanymi, po zakończeniu prac murarskich, tynkarskich oraz posadzkarskich. Podczas montażu drzwi w obrębie otworu i nad nim, nie może odbywać się inna praca prowadzona przez inną firmę. W przypadku pracy na wysokości zostanie wydzielona strefa niebezpieczna i oznakowana barierą stałą i tablicami. </div>

    </div>

  `;

}



/* --- Warunki pogodowe + obraz --- */

function sectionWarunkiPogodowe() {

  return `  

    <div class="section avoid-break">

      <div class="section-title">Warunki pogodowe wymagające wstrzymania prac</div>

      ${imgWithFallback("media/image2.jpeg","img-4cm","Warunki")}

    </div>

  `;

}



/* --- Zakres robót + obraz --- */

function sectionZakresRobot() {

  const rys = imgWithFallback("media/image33.jpeg","img-4cm", "Warunki");

  return `

    <div class="section avoid-break">

      <div class="section-title">Zakres robót</div>



     

      <div class="block">

        Drzwi stalowe są zmontowane i zapakowane wraz z ościeżnicą, dostarczane na paletach (po ok. 6-8 szt. drzwi na palecie). Przedrozładunkiem materiału z auta, należy przygotować miejsce złożenia elementów (wygrodzenie i oznakowanie). Wszystkie elementy są przygotowane do rozładunku mechanicznego (wózek widłowy, dźwig). Przed przystąpieniem do rozładunku mechanicznego należy sprawdzić czy paleta jest w dobrym stanie i czy elementy są zabezpieczone przed zsunięciem w postaci pasów transportowych spinających paletę. Rozładunek może również odbywać się ręcznie, z zastrzeżeniami w tabeli jak niżej. Rozładunek powinien sie odbywać na równym podłożu.

        Pracownicy muszą być wyposażeni w hełmy, rękawice i obuwie ochronne, kamizelkę odblaskową,

        okulary ochronne. Transport z miejsca rozładunku do miejsca wbudowania odbywać się powinien po wytyczonych i zabezpieczonych ciągach komunikacyjnych. Transport wewnętrzny na piętra nadziemne wykonać ręcznie przez klatkę schodową lub przy użyciu windy towarowej obsługiwanej przez uprawnionego operatora. Wewnątrz budynku na jednej kondygnacji drzwi roznoszone są ręcznie. Do ręcznego przenoszenia drzwi powinna być dobrana odpowiednia ilość pracowników w zależności od ciężaru elementu oraz jego gabarytów:

      </div>



      ${rys}

      <div class="block">Montaż drzwi stalowych wykonywany jest za pomocą kotew stalowych do ścian żelbetowych/murowanych lub blachowkrętów do ścian GK/konstrukcji stalowej w przygotowanym otworze. Po ustawieniu ościeżnicy w otworze za pomocą klinów i rozpórek wiercone są o twory w ościerzu ściany pod kotwy stalowe. Po zmocowaniu kotew/blachowkrętów sprawdzane jest położenie drzwi w pionie i poziomie. Podczas montażu wysokich drzwi może nastąpić montaż z użyciem podestu typu Faraone lub rusztowania. Następnie wykonywane jest wypełnianie luzu pomiędzy ościeżnicą a ścianą przy pomocy zaprawy cementowej, która będzie rozrabiana na miejscu przy użyciu mieszadła elektrycznego. Montaż okuć i samozamykaczy oraz regulacja wykonywana jest przy użyciu narzędzi ręcznych tj. wkrętak, młotek itp. oraz elektronarzędzi tj. wkrętarka, szlifierka, wiertarka. Przy montażu drzwi i osprzętu pracownicy musza zwrócić szczególna uwagę na stan techniczny elektronarzędzi (wiertarka udarowa, szlifierka kątowa) oraz przedłużaczy. Wszelkie zauważ one usterki muszą być natychmiast zgłaszane do nadzoru.

      Uszkodzony lub niekompletny sprzęt zostaje wyłączony z użytku do czasu naprawy/wymiany. Należy stosować rękawice, buty ochronne, hełmy oraz okulary ochronne szczególnie podczas wiercenia, cięcia i szlifowania metalu. Za każdym razem należy zapewnić odpowiednie oświetlenie stanowiska pracy.

      Po zakończonym montażu należy uprzątnąć stanowisko pracy. Odpady usunąć do odpowiednich kontenerów, stal, gruz itp.

      Szczególna uwagę należy zwrócić na puste opakowania i resztki pianki poliuretanowej które należy usuwać do kontenera z „odpadami

      niebezpiecznymi”

      </div>



      <div class="block"><b>b) substancje niebezpieczne i/lub mieszaniny niebezpieczne</b></div>

      <div class="block"> Każda substancja czy preparat uznane za niebezpieczne muszą posiadać kartę charakterystyki chemicznej. Nie wolno stosować substancji czy preparatów niebezpiecznych dla zdrowia, które nie posiadają kart charakterystyki chemicznej. Substancje i preparaty niebezpieczne należy użytkować i przechowywać w taki sposób, aby nie istniało ryzyko ich wejścia

      w nagłą i niekontrolowaną reakcję chemiczną z innymi substancjami. Montażyści zajmujący się wykonywaniem prac z użyciem substancji i preparatów niebezpiecznych będą odpowiednio przeszkoleni i wyposażeni w niezbędne środki ochrony

      indywidualnej.

      Produkty substancji niebezpiecznych, które będą użyte w realizacji zadania:

      </div>

      <ul class="cell-list">

        <li>Zaprawa ATLAS</li>

        <li>Piana SOUDAFOAM FR</li>

        <li>Piana SOUDAFOAM CLASSIC</li>

      </ul>

    </div>

  `;

}



/* --- ŚOI + 5 piktogramów --- */

function sectionSOI() {

  const i4 = imgWithFallback("media/image4.jpeg","media/image4.png","piktogram","Hełm");

  const i5 = imgWithFallback("media/image5.jpeg","media/image5.png","piktogram","Okulary");

  const i6 = imgWithFallback("media/image6.jpeg","media/image6.png","piktogram","Kamizelka");

  const i7 = imgWithFallback("media/image7.jpeg","media/image7.png","piktogram","Obuwie");

  const i8 = imgWithFallback("media/image8.jpeg","media/image8.png","piktogram","Rękawice");



  return `

    <table class="table avoid-break">

      <thead class="thead-boost">

        <tr><th>Piktogram</th><th>Nazwa</th><th>Kategoria</th><th>Norma</th></tr>

      </thead>

      <tbody>

        <tr><td>${i4}</td><td>Hełm ochronny z paskiem podbródkowym</td><td>4‑punktowy pasek</td><td>EN 397</td></tr>

        <tr><td>${i5}</td><td>Okulary ochronne gogle lub przyłbica</td><td>min. 1F</td><td>EN 166</td></tr>

        <tr><td>${i6}</td><td>Odzież robocza, kamizelka ostrzegawcza lub odzież ochronna odblaskowa</td><td>Klasa 2</td><td>EN ISO 20471</td></tr>

        <tr><td>${i7}</td><td>Obuwie ochronne chroniące staw skokowy</td><td>S3</td><td>EN ISO 20345</td></tr>

        <tr><td>${i8}</td><td>Rękawice ochronne</td><td>nie określono</td><td>EN 388</td></tr>

      </tbody>

    </table>

  `;

}



/* --- Ocena ryzyka + obraz --- */

function sectionOcenaRyzyka(brygName) {

    const rows = [

      {

        t: "Przygotowanie stanowisk roboczych",

        z: "potknięcie, poślizgnięcie podczas poruszania się po budowie",

        s: "Prawidłowe oświetlenie ciągów komunikacyjnych; zachowanie ostrożności; drożne komunikacyjne; obuwie ochronne S3",

        p: "2", c: "2", r: "M4", o: brygName

      },



      {

        t: "Dostawa materiałów, rozładunek i transport ręczny",

        z: "najechanie / potrącenie; uderzenie materiałem; przygniecenie; upadek materiału; upadek przedmiotu z wysokości; upadek człowieka; urazy układu mięśniowego; kolizje",

        s: "ŚOI (kask, rękawice, buty S3); dobór liczby pracowników; szkolenie; ostrożność; sprawdzenie stanu materiału; nieprzekraczanie norm transportu; czystość dróg transportowych; stosowanie norm transportu ręcznego",

        p: "2", c: "4", r: "M4", o: brygName

      },



      {

        t: "Praca z substancjami niebezpiecznymi",

        z: "podrażnienie dróg oddechowych; zatrucia; reakcje skórne; podrażnienie oczu",

        s: "ŚOI: okulary, rękawice, maska przeciwpyłowa; szkolenie z kart charakterystyki",

        p: "2", c: "2", r: "M4", o: brygName

      },



      {

        t: "Montaż drzwi",

        z: "skaleczenia; porażenie prądem; hałas; odpryski metalu; przeciążenia; przygniecenie",

        s: "Ostrożność; stosowanie ŚOI (kask, kamizelka, obuwie S3, okulary, rękawice); kontrola elektronarzędzi; aktualne przeglądy",

        p: "2", c: "2", r: "M4", o: brygName

      },



      {

        t: "Zakończenie prac, usuwanie odpadów",

        z: "potknięcia; poślizgnięcia; upadek na tym samym poziomie; urazy dłoni",

        s: "Zachowanie ostrożności; stosowanie ŚOI (kask, odzież odblaskowa, buty S3, okulary, rękawice)",

        p: "2", c: "2", r: "M4", o: brygName

      }

    ];



    const rowHtml = rows.map(r => `

      <tr class="avoid-break">

        <td style="text-align:left;">${escapeHtml(r.t)}</td>

        <td style="text-align:left;">${escapeHtml(r.z)}</td>

        <td style="text-align:left;">${escapeHtml(r.s)}</td>

        <td>${r.p}</td>

        <td>${r.c}</td>

        <td>${r.r}</td>

        <td>${escapeHtml(r.o)}</td>

      </tr>

    `).join("");



    const riskImg = imgWithFallback(

      "image10.jpeg",

      "img-center",

      "Skala ryzyka"

    );



    return `

      <div class="section avoid-break">

        <div class="section-title">Ocena ryzyka przy wykonywaniu zadań</div>



        <table class="table avoid-break risk-table">

          <colgroup>

            <col style="width:18%">

            <col style="width:17%">

            <col style="width:31%">

            <col style="width:4%">

            <col style="width:4%">

            <col style="width:5%">

            <col style="width:25%">

          </colgroup>



          <thead class="thead-boost">

            <tr>

              <th><span class="rotate">Kolejność wykonania robót</span></th>

              <th><span class="rotate">Zagrożenie</span></th>

              <th><span class="rotate">Sposoby zmniejszenia ryzyka</span></th>

              <th><span class="rotate">P</span></th>

              <th><span class="rotate">C</span></th>

              <th><span class="rotate">MSD</span></th>

              <th><span class="rotate">Odpowiedzialny</span></th>

            </tr>

          </thead>



          <tbody>

            ${rowHtml}

          </tbody>

        </table>

      </div>

    

 

  

    <div class="section avoid-break">

      <div class="section-title">d) Ocena ryzyka przy wykonaniu zadań</div>

      ${riskImg}

      

    </div>

  `;

}



/* --- Wykaz sprzętu --- */

function sectionWykazSprzetu() {

  return `

    <div class="section avoid-break">

      <div class="section-title">Wykaz sprzętu</div>

      <table class="table avoid-break">

        <thead class="thead-boost">

          <tr><th>Nazwa sprzętu</th><th>Uprawnienia</th><th>UDT</th></tr>

        </thead>

        <tbody>

          <tr><td>Szlifierka kątowa</td><td>Brak</td><td>N</td></tr>

          <tr><td>Wiertarka udarowa</td><td>Brak</td><td>N</td></tr>

          <tr><td>Wkrętarka</td><td>Brak</td><td>N</td></tr>

        </tbody>

      </table>

    </div>

  `;

}

function sectionBrygadzista(inwestycja, brygName, telBryg) {

    let rows = `

    <tr><td>1.</td><td>${escapeHtml(brygName)}</td><td>${escapeHtml(telBryg)}</td><td></td></tr>

  `;

  return `

      <div class="section-title">

          Ewakuacja i sytuacje awaryjne          miejsce zbiórki podczas ewakuacji

          <br></div>

    <table class="table avoid-break">

      <thead class="thead-boost">

        <tr><th></th><th>Imię i nazwisko</th><th>Nr. Telefonu</th><th>Podpis</th></tr>

      </thead>

      <tbody>

        <tr><td>${escapeHtml(inwestycja)}</td><td>${escapeHtml(brygName)}</td><td>${escapeHtml(telBryg)}</td><td></td></tr>

      </tbody>

    </table>

    <div class="section avoid-break">

      <div class="block">W przypadku ewakuacji brygady montażowe kierują sie do miejsca wyznaczonej<br> przez GW w przypadku ewakuacji która nastąpi podczas pracy</div>

      <div class="block">

        a)  droga i sposób ewakuacji<br>

        Ewakuacja z budynku do miejsca zbiórki brygady nastąpi z każdego piętra zgodnie z planem BIOZ

        <br>

        b) sposób postępowania w sytuacjach awaryjnych <br>

       

        W przypadku sytuacji awaryjnej, np. pożaru czy ogłoszenia alarmu należy<br>

        - przerwać pracę<br>

        - natychmiast wyłączyć używane narzędzia i urządzenia<br>

        - opuścić teren budowy najkrótszą drogą zgodnie z planem ewakuacji i udać się do punktu zbiórki<br>

        - stosować się do poleceń kierującego ewakuacją W czasie ewakuacji zabrania się:<br>

        - przechodzenia w przeciwnym kierunku do kierunku ewakuacji;<br>

        - zatrzymywania się lub utrudniania przejścia<br>

      </div>

    </div>

  `;

}

function sectionPraceSzczegolnieNiebezpieczne(brygName) {



  const rows = [

    {

      t: "roboty budowlane, rozbiórkowe, remontowe i montażowe prowadzone bez wstrzymania ruchu zakładu pracy lub jego części",

      tn: "T",

      o: brygName

    },

    {

      t: "prace w zbiornikach, kanałach, wewnątrz urządzeń technicznych i w innych niebezpiecznych przestrzeniach zamkniętych",

      tn: "N",

      o: brygName

    },

    {

      t: "prace przy użyciu materiałów niebezpiecznych",

      tn: "T",

      o: brygName

    },

    {

      t: "praca na wysokości",

      tn: "T",

      o: brygName

    },

    {

      t: "prace w obszarze czynnych linii kolejowych i tramwajowych",

      tn: "N",

      o: brygName

    },

    {

      t: "prace gazoniebezpieczne",

      tn: "N",

      o: brygName

    },

    {

      t: "prace niebezpieczne pod względem pożarowym",

      tn: "N",

      o: brygName

    },

    {

      t: "prace prowadzone z wody lub pod wodą",

      tn: "N",

      o: brygName

    },

    {

      t: "<i>[inne prace]</i>",

      tn: "",

      o: brygName

    }

  ];



  const rowHtml = rows.map(r => `

    <tr class="avoid-break">

      <td style="text-align:left;">${r.t}</td>

      <td>${r.tn}</td>

      <td>${escapeHtml(r.o)}</td>

    </tr>

  `).join("");



  return `

    <div class="section avoid-break">

      <div class="section-title">Prace szczególnie niebezpieczne</div>



      <div class="note">

        [określić jakie prace szczególnie niebezpieczne będą wykonywane podczas zadania i kto będzie prowadził bezpośredni nadzór]

      </div>



      <table class="table avoid-break prace-niebezp-table">

       

        <colgroup>

          <col style="width:60%">

          <col style="width:10%">

          <col style="width:30%">

        </colgroup>



        <thead class="thead-boost">

          <tr>

            <th>Rodzaje prac uznanych za szczególnie niebezpieczne</th>

            <th>(T/N)</th>

            <th>Osoba pełniąca<br>bezpośredni nadzór</th>

          </tr>

        </thead>



        <tbody>

          ${rowHtml}

        </tbody>

      </table>

    </div>

  `;

}



/* --- Lista pracowników --- */

function sectionListaPracownikow(brygName, pracWybrani) {

  let rows = `

    <tr><td>1.</td><td>${escapeHtml(brygName)}</td><td>Brygadzista</td><td>ASSA ABLOY</td><td></td></tr>

  `;



  pracWybrani.forEach((p, i) => {

    rows += `<tr><td>${i+2}.</td><td>${escapeHtml(p)}</td><td>Montażysta</td><td>ASSA ABLOY</td><td></td></tr>`;

  });



  return `

    <div class="section avoid-break">

      <div class="section-title">Lista pracowników zapoznanych z IBWR</div>

      <table class="table avoid-break">

        <thead class="thead-boost">

          <tr><th>L.p.</th><th>Imię i nazwisko</th><th>Stanowisko</th><th>Firma</th><th>Podpis</th></tr>

        </thead>

        <tbody>${rows}</tbody>

      </table>

    </div>

  `;

}

async function waitForImagesToLoad(container) {
  const imgs = Array.from(container.querySelectorAll('img'));
  if (imgs.length === 0) return;

  await Promise.all(
    imgs.map(img => {
      if (img.complete && img.naturalWidth) return Promise.resolve();
      return new Promise(res => {
        img.addEventListener('load', res, { once: true });
        img.addEventListener('error', res, { once: true });
      });
    })
  );
}

function generatePdfToNewTab(element) {
  const opt = {
    margin: [0, 0, 5, 5],
    filename: "IBWR.pdf",
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
    pagebreak: { mode: ['css', 'legacy'] }
  };

  return html2pdf().set(opt).from(element).toPdf().output("bloburl");
}

async function generatePdfDownload(element, filename = "IBWR.pdf") {
  const opt = {
    margin: [5, 5, 5, 5],
    filename: filename,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
    pagebreak: { mode: ['css', 'legacy'] }
  };

  await new Promise(r => setTimeout(r, 500));

  return html2pdf().set(opt).from(element).save();
}


document.getElementById("btnGenerate").addEventListener("click", async () => {

  const kier = val("kierownik");
  const brygId = val("brygadzista");
  const b = DB.brygadzisci.find(x => x.id === brygId);
  if (!b) return alert("Wybierz brygadzistę.");

  const inwestycja = val("inwestycja");
  const General = val("General");
  const ulica = val("ulica");
  const data1 = val("data1");
  const data2 = val("data2");
  const datadzien = val("datadzien");
  const pracWybrani = Array.from(document.querySelectorAll(".prac-chk:checked"))
                           .map(x => x.value);

  const doc = document.getElementById("pdfDoc");

  doc.innerHTML = `
    ${sectionLogoTitle()}
    ${sectionDaneProjektu(inwestycja, General, ulica)}
    ${sectionWykonawca(kier, b.name, datadzien)}
    ${sectionGeneralnyWykonawca()}
    ${sectionTermin(data1, data2)}
    ${sectionMiejsceRobot(ulica)}
    ${sectionWarunkiPogodowe()}
    ${sectionZakresRobot()}
    ${sectionSOI()}
    ${sectionOcenaRyzyka(b.name)}
    ${sectionBrygadzista(inwestycja, b.name, b.phone)}
    ${sectionPraceSzczegolnieNiebezpieczne(b.name)}
    ${sectionWykazSprzetu()}
    ${sectionListaPracownikow(b.name, pracWybrani)}
  `;

  // ✔ 1) Wyświetlenie PDF w nowej karcie
  const url = await generatePdfToNewTab(doc);
  window.open(url, "_blank");

  // ✔ 2) Automatyczne pobranie
  const safe = s => (s || "").toString().replace(/[\\/:*?"<>|]/g, "_");
  const fileName = `IBWR - ${safe(inwestycja)} - ${safe(datadzien)}.pdf`;

  await generatePdfDownload(doc, fileName);
});



}; // koniec window.onload

})(); // koniec IIFE