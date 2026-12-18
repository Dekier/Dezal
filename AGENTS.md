# GPW Screener

## Stack i struktura

- Nuxt 4, Vue 3, TypeScript, SCSS.

## Ważne dane

- Firma: DEŻAL, ul. Jaroczyńskiego 41, Poznań (Piątkowo). Sprzedaż i montaż rolet, plis, żaluzji, verticali i moskitier.
- Obszar działania – 13 gmin: Poznań, Suchy Las, Czerwonak, Swarzędz, Kleszczewo, Kórnik, Mosina, Puszczykowo, Luboń, Komorniki, Dopiewo, Tarnowo Podgórne, Rokietnica.
- Pomiar jest bezpłatny tylko w pakiecie z montażem – nie reklamujemy go jako osobnej darmowej usługi. Główne zaproszenie to konsultacja w salonie (ul. Jaroczyńskiego 41; wizytę najlepiej potwierdzić telefonicznie). Montaż jest zawsze płatny i wliczony w cenę każdej sztuki – na stronie o montażu w kontekście ceny nie piszemy (nigdy „bezpłatny montaż”).
- Dopłata zależy od sposobu montażu (do ściany / do okna), ale klient ma tego nie wiedzieć: żadnych kwot dopłat na stronie ani w projektach.
- Plis nie montujemy na ścianie – czynnik „sposób montażu” dotyczy tylko rolet i innych produktów.
- Nie pokazujemy opinii klientów. W sekcjach o cenie nie podajemy kwot.
- Podpisy zdjęć realizacji: rodzaj pomieszczenia (np. „Plisy w salonie”), bez miejscowości – nie znamy lokalizacji realizacji. Ten sam tekst w alt, na hover „Powiększ”.
- Filtry na /realizacje: jeden pasek z dwiema rozwijanymi listami – Produkt (`?type=<slug-produktu>`, nie `typ`) i Pomieszczenie (`?room=`), działają razem. Pomieszczenia zdjęć są w `app/assets/content/realizations-rooms.json` – nowe zdjęcie realizacji trzeba tam dopisać (albo zostaje tylko w „Wszystkie”). Nowe funkcje najpierw projektujemy w Figmie, kod dopiero po akceptacji.
- Sekcja z mapą na stronach produktów: komponent `ServiceArea` (dane granic gmin w `app/assets/content/service-area.json`).
- Zdjęcia realizacji (strony produktów i /realizacje): na hover przycisk „Powiększ”. Każde zdjęcie ma podpis z miejscem pod SEO („[produkt] w [pomieszczeniu]”, np. „Plisy w salonie”).
- Przykładowe realizacje na stronach produktów: najlepiej 4 zdjęcia w układzie 7/5 + 5/7. Przy 2–3 zdjęciach boksy mają te same rozmiary co przy 4 (żadne zdjęcie na całą szerokość).
- Okruszki na stronach produktów mają 2 poziomy: „Strona główna / [produkt]” (bez „Oferta”).
- Mapy: dane z OpenStreetMap, w stylu mapy z /kontakt. Na mapie „gdzie montujemy” podpis OSM jest w stopce („Dane mapy: © współtwórcy OpenStreetMap (ODbL)”, z linkiem do openstreetmap.org/copyright), nie na mapie.
- Mapa „gdzie montujemy”: po prawej mapa, po lewej tytuł i opis. Bez szarego tła i bez rzeki; Poznań tylko z żółtym obrysem. Nazwy miejscowości tylko na mapie (bez osobnej listy obok) – w kodzie jako `<text>` w SVG wstawionym w HTML, żeby były czytelne dla Google i AI.
- Teksty: jednoliterowe spójniki i przyimki (i, w, z, o, a, u) łącz twardą spacją z następnym słowem, żeby nie zostawały na końcu linii.
- SEO: wszystko, co dodajemy (nazwy miejscowości, podpisy, opisy), ma być zwykłym tekstem w HTML renderowanym na serwerze – widocznym dla Google i AI, nie tylko na obrazku czy po JS.
- Ruch: GA4 od 14.10.2026 zaniża dane (zgoda na cookies) – SEO oceniaj z Google Search Console.

## Zasady zmian

- Odpowiadaj zawsze po polsku.
- Nie commituj bez pytania.

- Rób tylko to, o co poproszono. Bez "przy okazji" refaktorów, przenoszenia plików i zmiany formatowania w plikach, których zadanie nie dotyczy.
- Nie dodawaj funkcji, opcji ani abstrakcji "na zapas". Trzy podobne linie są lepsze niż przedwczesna abstrakcja.
- Gdy zadanie jest niejasne albo wymaga decyzji, zapytaj, zanim zaczniesz pisać.
- Zawsze używaj assets\stylesheets\mixins.scss do rwd
- zawsze używaj tylko tych zmiennych a jak chcesz dodać to mnie zapytaj: assets\stylesheets\main-variables.scss
- mixiny wrzucamy do klasy a nie do mixina klase
- nie używaj i innych media niż to co jest w mixins
- Używaj klas BEM np (`List__...`, `Thesis__...`).
- Interfejs i teksty pozostawiaj po polsku.
- Nie dodawaj zależności bez zapytania.
- Zmieniaj tylko pliki niezbędne do zadania.
- Style zawsze mają być jako klasy i w osobnym pliku
- Jeżeli czegoś nie wiesz lub nie jesteś pewnień to pytaj i nie zgaduj.
- nie musisz robić importów from 'vue'

# Zależności

- Nie instaluj pakietów bez zgody. Przy prośbie o pakiet napisz, po co jest i czy nie da się tego zrobić tym, co już mamy.
- Pakiet dodajemy dopiero, gdy bieżące zadanie go wymaga

## Komentarze

- Komentarz mówi, DLACZEGO, nigdy CO. Bez komentarzy opisujących oczywisty kod i bez nagłówków sekcji.

## Gotowe, gdy

- Funkcja działa w UI.
- Brak błędów TypeScript/formatowania.
