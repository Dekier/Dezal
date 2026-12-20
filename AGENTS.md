# GPW Screener

## Stack i struktura

- Nuxt 4, Vue 3, TypeScript, SCSS.

## Ważne dane

- Firma: DEŻAL, ul. Jaroczyńskiego 41, Poznań (Piątkowo). Sprzedaż i montaż rolet, plis, żaluzji, verticali i moskitier.
- Obszar działania – 13 gmin: Poznań, Suchy Las, Czerwonak, Swarzędz, Kleszczewo, Kórnik, Mosina, Puszczykowo, Luboń, Komorniki, Dopiewo, Tarnowo Podgórne, Rokietnica.
- Pomiar jest bezpłatny tylko w pakiecie z montażem – nie reklamujemy go jako osobnej darmowej usługi. Główne zaproszenie to konsultacja w salonie (ul. Jaroczyńskiego 41; wizytę najlepiej potwierdzić telefonicznie). Montaż jest zawsze płatny (nigdy „bezpłatny montaż”). Od 19.12.2026 kalkulator pokazuje go osobno: cena produktu, „montaż od X zł za sztukę” i suma – wszystkie kwoty z dopiskiem „brutto”.
- Dopłata zależy od sposobu montażu (do ściany / do okna), ale klient ma tego nie wiedzieć: żadnych kwot dopłat na stronie ani w projektach.
- Plis nie montujemy na ścianie – czynnik „sposób montażu” dotyczy tylko rolet i innych produktów.
- Nie pokazujemy opinii klientów. Jedyne kwoty na stronie to wynik kalkulatora (cena produktu, montaż i suma, brutto) i dopisek o prowadzeniu bocznym żaluzji aluminiowych 25 mm i drewnianych 25 mm (40 zł za sztukę) w sekcji „Od czego zależy cena?” na stronach produktów (produkt ustala strona). Nigdzie nie pokazujemy grup cenowych, dopłat ani cennika, a klient nie wybiera grupy ani tkaniny. Kalkulator dostaje tylko gotowe, przeliczone tabele bez nazw grup – zasad przeliczenia nie zapisujemy w repo.
- Kalkulator: komponent `PriceCalculator` (dane w `app/assets/content/price-calculator.json`, generowane z cenników DECO-SUN, DECO-STYL 2024 i plisylux 2025 skryptami poza repo – nie edytuj ręcznie). Każda tabela ma: `prices` (cena produktu, zaokrąglona w górę do 5 zł), `montage` (montaż za sztukę), `name` (nazwa w wyniku), opcjonalnie `note` i `what`. Układ (projekt v2 w Figmie, zaakceptowany 19.12.2026): kroki 1. „Wybierz rodzaj” (karty rodzaju + pole „zaznacz” na opcję), 2. „Wpisz wymiar okna”, 3. „Twoja cena za 1 sztukę” – produkt „od X zł”, montaż „od X zł”, „Razem z montażem od X zł brutto” i dopisek, że ceny są brutto. Bez kart i opcji kroki są dwa. Strony: rolety materiałowe (opcja „Okno dachowe”), dzień-noc, plisy, rzymskie, żaluzje aluminiowe (karty 25 / 50 mm, przy 25 mm opcja „Wersja zaciemniająca 100%”), żaluzje drewniane (karty 25 / 50 / 65 mm, przy 50 mm opcja „Lamele z PCV drewnopodobnego”), verticale (karty pasy 127 / 89 mm), moskitiery (ramkowa LUX).
- Podpisy zdjęć realizacji: rodzaj pomieszczenia (np. „Plisy w salonie”), bez miejscowości – nie znamy lokalizacji realizacji. Ten sam tekst w alt, na hover „Powiększ”.
- Filtry na /realizacje: jeden pasek z dwiema rozwijanymi listami – Produkt (`?type=<slug-produktu>`, nie `typ`) i Pomieszczenie (`?room=`), działają razem. Pomieszczenia zdjęć są w `app/assets/content/realizations-rooms.json` – nowe zdjęcie realizacji trzeba tam dopisać (albo zostaje tylko w „Wszystkie”). Nowe funkcje najpierw projektujemy w Figmie, kod dopiero po akceptacji.
- Sekcja z mapą na stronach produktów: komponent `ServiceArea` (dane granic gmin w `app/assets/content/service-area.json`).
- Zdjęcia realizacji (strony produktów i /realizacje): na hover przycisk „Powiększ”. Każde zdjęcie ma podpis z miejscem pod SEO („[produkt] w [pomieszczeniu]”, np. „Plisy w salonie”).
- Przykładowe realizacje na stronach produktów: najlepiej 4 zdjęcia w układzie 7/5 + 5/7. Przy 2–3 zdjęciach boksy mają te same rozmiary co przy 4 (żadne zdjęcie na całą szerokość).
- Okruszki na stronach produktów mają 2 poziomy: „Strona główna / [produkt]” (bez „Oferta”).
- Mapy: dane z OpenStreetMap, w stylu mapy z /kontakt. Na mapie „gdzie montujemy” podpis OSM jest w stopce („Dane mapy: © współtwórcy OpenStreetMap (ODbL)”, z linkiem do openstreetmap.org/copyright), nie na mapie.
- Mapa „gdzie montujemy”: po prawej mapa, po lewej tytuł i opis. Bez szarego tła i bez rzeki; Poznań tylko z żółtym obrysem. Nazwy miejscowości tylko na mapie (bez osobnej listy obok) – w kodzie jako `<text>` w SVG wstawionym w HTML, żeby były czytelne dla Google i AI.
- Żaluzje drewniane to w ofercie żaluzje drewniane i bambusowe – na stronie /zaluzje-drewniane i w SEO (tytuły, opisy, FAQ, meta) piszemy „drewniane i bambusowe”. Informacje producenta o drewnie i bambusie (aklimatyzacja, wrażliwość ciemnych kolorów) podajemy własnymi słowami, nie kopią. Sekcja `WoodBambooInfo` (pod kalkulatorem na /zaluzje-drewniane): etykiety na kartach jako mały szary napis z żółtą kropką, bez „dziobków” i bez żółtych wypełnionych plakietek; pod sekcją odstęp 60 px.
- W tekstach o produktach piszemy „produkujemy”, nie „szyjemy” (np. „Każdą roletę produkujemy na wymiar”).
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
