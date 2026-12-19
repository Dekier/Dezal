<template>
  <main class="Page__main-container">
    <ProductHero
      :title-lines="['Verticale']"
      :description="product.description"
      image-src="/images/verticale/dezal-poznan-roleta-verticale-1.webp"
      image-alt="Verticale – realizacja DEŻAL"
      primary-label="Umów konsultację"
      primary-link="/kontakt"
      secondary-label="Zobacz realizacje"
      realizations-id="realizacje"
    />

    <ProductRealizations
      section-id="realizacje"
      more-link="/realizacje?type=verticale"
      title="Przykładowe realizacje"
      description="Zobacz verticale zamontowane w różnych wnętrzach."
      image-alt-prefix="Verticale"
      :images="bottomImages"
    />

    <PriceCalculator
      product="verticale"
      title="Od czego zależy cena verticali?"
      description="Każdy vertical robimy na&nbsp;wymiar konkretnego okna, dlatego nie&nbsp;ma jednej ceny z&nbsp;cennika. Wpisz wymiar, a&nbsp;pokażemy, od&nbsp;jakiej kwoty zaczynamy. Dokładną cenę podamy, gdy wybierzesz tkaninę i&nbsp;system."
      whole-window
    />

    <ProductContact
      :title-lines="['Dobierz verticale', 'do swojego wnętrza']"
      description="Zapraszamy na konsultację do naszego salonu w Poznaniu. Pomożemy dobrać verticale do Twoich okien."
      link-label="Skontaktuj się z nami"
      link-to="/kontakt"
    />

    <Questions :title="faqTitle" :faqList="faqData" />
    <LazyListOfArticles :articles="featuredArticles" />
    <ServiceArea product="verticale" />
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

const chosenArticleIndices = [1, 0, 4];

// Automatycznie mapujemy wybrane indeksy na pełne obiekty artykułów
const featuredArticles = computed(() => {
  return chosenArticleIndices.map((index) => articles[index]).filter(Boolean); // filter(Boolean) zabezpiecza Cię przed błędem, gdybyś wpisał indeks, który nie istnieje
});

// --- DANE DO FAQ (Verticale / Żaluzje pionowe) ---
const faqTitle = ref('Najczęściej zadawane pytania\no verticale');

const faqData = ref([
  {
    question: 'Gdzie najczęściej montuje się żaluzje pionowe (verticale)?',
    answer:
      'Verticale są idealnym rozwiązaniem do przesłonięcia bardzo dużych powierzchni szklanych. Tradycyjnie kojarzone są z biurami, gabinetami czy instytucjami publicznymi, jednak coraz częściej wybierane są do nowoczesnych domów prywatnych z dużymi oknami tarasowymi, a także jako eleganckie ścianki działowe dzielące przestrzeń.',
  },
  {
    question: 'Jak steruje się verticalami i jak obracają się pasy?',
    answer:
      'Sterowanie verticalami jest dwufunkcyjne. Za pomocą łańcuszka kulkowego możesz płynnie obracać lamele (pasy materiału) wokół własnej osi o 180 stopni, dostosowując kąt wpadania światła. Z kolei za pomocą sznurka możesz całkowicie zsunąć lamele na jedną stronę okna, rozsunąć je od środka na boki (jak kurtynę teatralną) lub zsunąć do środka.',
  },
  {
    question: 'Czy żaluzje pionowe można zamontować na oknach ze skosami?',
    answer:
      'Tak, verticale to jeden z niewielu systemów osłonowych, który doskonale radzi sobie z nietypowymi kształtami architektonicznymi. Dzięki specjalnej konstrukcji szyny, żaluzje pionowe można bez problemu zamontować w pomieszczeniach ze skosami, na przykład na poddaszach, dopasowując długość poszczególnych lameli do kąta nachylenia sufitu.',
  },
  {
    // AKTUALIZACJA: Skrócona odpowiedź z ostrzeżeniem przed pralką i parametrem URL
    question: 'Jak dbać i czyścić żaluzje pionowe (verticale)?',
    answer:
      'Pasy verticali zbierają mniej kurzu dzięki powłoce antystatycznej, ale z czasem wymagają odświeżenia. Kategorycznie nie wolno wrzucać ich luzem do pralki ani silnie wykręcać – trwałe połamane zagniecenia całkowicie zniszczą materiał! Przejdź do naszego artykułu, aby dowiedzieć się, jak prawidłowo zwinąć lamele w luźne rulony, bezpiecznie umyć je w wannie i wysuszyć pod własnym ciężarem.',
    article_url: '/wiedza/czyszczenie-poradnik',
  },
  {
    question: 'Z jakich materiałów wykonane są pasy żaluzji pionowych?',
    answer:
      'Najpopularniejsze są lamele wykonane z tkanin poliestrowych o różnym stopniu przepuszczalności światła – od delikatnie rozpraszających po całkowicie zaciemniające (blackout). W miejscach o podwyższonych wymogach higienicznych lub sanitarnych (np. placówki medyczne) stosuje się również lamele wykonane ze specjalnego tworzywa PCV, które są całkowicie wodoodporne i łatwe do dezynfekcji.',
  },
]);
// -------------------------------------------------

// Zdjęcia do dolnej galerii
const bottomImages = ref([
  {
    id: 1,
    url: '/images/verticale/dezal-poznan-roleta-verticale-1.webp',
    alt: 'Verticale w gabinecie',
  },
  {
    id: 2,
    url: '/images/verticale/dezal-poznan-roleta-verticale-2.webp',
    alt: 'Verticale w biurze',
  },
]);

// Dane do komponentu Offer
const offerData = ref({
  title: 'Zobacz również',
  description: '',
  showBoxes: [
    'rolety-dzien-noc',
    'rolety-materialowe',
    'rolety-rzymskie',
    'plisy',
    'zaluzje-drewniane',
    'zaluzje-aluminiowe',
    'moskitiery',
  ],
});

const product = offerPage.boxes[5];

useHead({
  // Razem z " | DEŻAL" wyniesie 52 znaki – idealnie.
  title: 'Verticale (Żaluzje Pionowe) na wymiar Poznań',
  htmlAttrs: {
    lang: 'pl',
  },
  meta: [
    {
      name: 'description',
      // 134 znaków. Trafia w punkt: słowa kluczowe, przeznaczenie (biura/duże okna) i konsultację w salonie.
      content:
        'Żaluzje pionowe (verticale) na wymiar w Poznaniu. Idealne do biur i domów z dużymi oknami. Doradztwo w salonie i profesjonalny montaż!',
    },
    {
      property: 'og:title',
      content: 'Verticale (Żaluzje Pionowe) na wymiar Poznań',
    },
    {
      property: 'og:description',
      content:
        'Żaluzje pionowe (verticale) na wymiar w Poznaniu. Idealne do biur i domów z dużymi oknami. Doradztwo w salonie i profesjonalny montaż!',
    },
    {
      property: 'og:image',
      // UWAGA: Pełny adres URL oraz prawidłowy folder (verticale)
      content:
        'https://dezalroletypoznan.pl/images/verticale/dezal-poznan-roleta-verticale-1.webp',
    },
    {
      property: 'og:image:alt',
      content:
        'Montaż żaluzji pionowych (verticali) na wymiar w Poznaniu - realizacja DEŻAL',
    },
  ],
  canonical: 'https://dezalroletypoznan.pl/verticale',
});
</script>

<style scoped lang="scss">
@use '@/assets/stylesheets/product-page' as *;
</style>
