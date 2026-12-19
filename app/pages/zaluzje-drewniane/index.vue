<template>
  <main class="Page__main-container">
    <ProductHero
      :title-lines="['Żaluzje drewniane', 'i\u00a0bambusowe']"
      :description="product.description"
      image-src="/images/zaluzje/dezal-poznan-zaluzja-drewniana-1.webp"
      image-alt="Żaluzje drewniane – realizacja DEŻAL"
      primary-label="Umów konsultację"
      primary-link="/kontakt"
      secondary-label="Zobacz realizacje"
      realizations-id="realizacje"
    />

    <ProductRealizations
      section-id="realizacje"
      more-link="/realizacje?type=zaluzje-drewniane"
      title="Przykładowe realizacje"
      description="Zobacz nasze realizacje żaluzji drewnianych i&nbsp;bambusowych."
      image-alt-prefix="Żaluzje drewniane"
      :images="bottomImages"
    />

    <PriceCalculator
      product="zaluzje-drewniane"
      title="Od czego zależy cena żaluzji drewnianych i&nbsp;bambusowych?"
      description="Każdą żaluzję drewnianą i&nbsp;bambusową robimy na&nbsp;wymiar konkretnego okna, dlatego nie&nbsp;ma jednej ceny z&nbsp;cennika. Wpisz wymiar, a&nbsp;pokażemy, od&nbsp;jakiej kwoty zaczynamy. Dokładną cenę podamy, gdy wybierzesz rodzaj i&nbsp;kolor lameli."
    />

    <WoodBambooInfo />

    <ProductContact
      :title-lines="['Dobierz żaluzje drewniane', 'lub bambusowe do wnętrza']"
      description="Zapraszamy na konsultację do naszego salonu w Poznaniu. Pomożemy dobrać żaluzje drewniane lub bambusowe do&nbsp;Twoich okien i&nbsp;wnętrza."
      link-label="Skontaktuj się z nami"
      link-to="/kontakt"
    />

    <Questions :title="faqTitle" :faqList="faqData" />
    <LazyListOfArticles :articles="featuredArticles" />
    <ServiceArea product="żaluzje drewniane i&nbsp;bambusowe" />
    <ProductRelated
      :title="offerData.title"
      :items="offers.boxes"
      :show-types="offerData.showBoxes"
    />
  </main>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import offerPage from '~/assets/content/offers.json';
import offers from '~/assets/content/offers-landing.json';
import articles from '~/assets/content/articles.json';

const chosenArticleIndices = [5, 0, 4];

// Automatycznie mapujemy wybrane indeksy na pełne obiekty artykułów
const featuredArticles = computed(() => {
  return chosenArticleIndices.map((index) => articles[index]).filter(Boolean); // filter(Boolean) zabezpiecza Cię przed błędem, gdybyś wpisał indeks, który nie istnieje
});

// --- DANE DO FAQ (Żaluzje drewniane) ---
const faqTitle = ref(
  'Najczęściej zadawane pytania\no żaluzje drewniane i\u00a0bambusowe'
);

const faqData = ref([
  {
    question: 'Czym różnią się żaluzje drewniane 25 mm od 50 mm?',
    answer:
      'Szerokość lameli dobieramy zazwyczaj do wielkości okna i sposobu montażu. Lamele 25 mm są lżejsze i węższe, dlatego idealnie nadają się do montażu bezpośrednio na skrzydle okna (nawet bezinwazyjnie). Lamele 50 mm prezentują się niezwykle elegancko na dużych przeszkleniach, ale z racji gabarytów montuje się je najczęściej do ściany lub sufitu nad wnęką.',
  },
  {
    question: 'Czy żaluzje drewniane są bardzo ciężkie?',
    answer:
      'Tak, naturalne drewno (zwłaszcza przy szerokości 50 mm i dużych oknach) ma swoją wagę. Z tego powodu, przy dużych gabarytach wymagany jest solidny montaż inwazyjny na kołkach rozporowych (do ściany/sufitu). Alternatywą są żaluzje bambusowe, które zachowują naturalny wygląd, ale są znacznie lżejsze od drewna.',
  },
  {
    question:
      'Ile miejsca nad oknem zajmuje podciągnięta żaluzja drewniana (tzw. pakiet)?',
    answer:
      'Lamele z drewna są grubsze od aluminiowych, dlatego po całkowitym podciągnięciu zajmują więcej miejsca (zwykle pakiet stanowi około 10-15% całkowitej wysokości rozłożonej żaluzji). Przy planowaniu montażu do ściany nad wnęką, musimy zawiesić ją odpowiednio wysoko, aby zwinięty pakiet nie blokował swobodnego otwierania skrzydeł okiennych.',
  },
  {
    question: 'Jak dbać i czyścić żaluzje drewniane?',
    answer:
      'Naturalne drewno jest wyjątkowo wrażliwe na wilgoć, dlatego żaluzje czyścimy wyłącznie na sucho. Użycie mokrej szmatki lub płynów chemicznych to najprostsza droga do zmatowienia lakieru, spęcznienia i trwałego wygięcia lameli! Przejdź do naszego artykułu, aby dowiedzieć się, jak bezpiecznie usuwać kurz i trudniejsze zabrudzenia bez ryzyka uszkodzenia drewna.',
    article_url: '/wiedza/czyszczenie-poradnik',
  },
  {
    question: 'Czy mogę zamontować żaluzje drewniane w łazience?',
    answer:
      'Prawdziwe drewno naturalne pod wpływem dużej wilgoci i skoków temperatur może po czasie zacząć się odkształcać. Do łazienek oraz słabo wentylowanych kuchni zdecydowanie polecamy żaluzje z bambusa (są dużo odporniejsze na wilgoć) lub żaluzje aluminiowe w okleinie drewnopodobnej.',
  },
]);
// ------------------------------------------

// Obrazki na dole strony
const bottomImages = ref([
  {
    id: 1,
    url: '/images/zaluzje/dezal-poznan-zaluzja-drewniana-2.webp',
    alt: 'Żaluzje drewniane w gabinecie kosmetycznym',
  },
  {
    id: 2,
    url: '/images/zaluzje/dezal-poznan-zaluzja-drewniana-1.webp',
    alt: 'Ciemne żaluzje drewniane w salonie',
  },
  {
    id: 3,
    url: '/images/zaluzje/dezal-poznan-zaluzja-drewniana-4.webp',
    alt: 'Żaluzje drewniane w kuchni',
  },
  {
    id: 3,
    url: '/images/zaluzje/dezal-poznan-zaluzja-drewniana-6.webp',
    alt: 'Żaluzja drewniana w łazience',
  },
]);

// Dane do boksów "Zobacz również"
const offerData = ref({
  title: 'Zobacz również',
  description: '',
  showBoxes: [
    'rolety-dzien-noc',
    'rolety-materialowe',
    'rolety-rzymskie',
    'plisy',
    'verticale',
    'moskitiery',
    'zaluzje-aluminiowe',
  ],
});

const product = offerPage.boxes[8];

useHead({
  // Łącznie z dopiskiem Nuxta " | DEŻAL" da 55 znaków – idealnie.
  title: 'Żaluzje Drewniane i Bambusowe na Wymiar Poznań',
  htmlAttrs: {
    lang: 'pl',
  },
  meta: [
    {
      name: 'description',
      // ~140 znaków; frazy: drewniane, bambusowe, na wymiar, Poznań, lamele 25/50/65 mm.
      content:
        'Żaluzje drewniane i bambusowe na wymiar w Poznaniu. Lamele 25, 50 i 65 mm, doradztwo w salonie i montaż. Sprawdź cenę w kalkulatorze!',
    },
    {
      property: 'og:title',
      content: 'Żaluzje Drewniane i Bambusowe na Wymiar Poznań',
    },
    {
      property: 'og:description',
      content:
        'Żaluzje drewniane i bambusowe na wymiar w Poznaniu. Lamele 25, 50 i 65 mm, doradztwo w salonie i montaż. Sprawdź cenę w kalkulatorze!',
    },
    {
      property: 'og:image',
      // UWAGA: Pełny adres URL!
      content:
        'https://dezalroletypoznan.pl/images/zaluzje/dezal-poznan-zaluzja-drewniana-1.webp',
    },
    {
      property: 'og:image:alt',
      content:
        'Montaż żaluzji drewnianych i bambusowych na wymiar w Poznaniu - realizacja DEŻAL',
    },
  ],
  // UWAGA: Dopasuj dokładnie do adresu URL tej konkretnej podstrony na serwerze!
  canonical: 'https://dezalroletypoznan.pl/zaluzje-drewniane',
});
</script>

<style scoped lang="scss">
@use '@/assets/stylesheets/product-page' as *;
</style>
