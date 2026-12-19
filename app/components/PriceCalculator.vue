<template>
  <section class="PriceCalculator__main-container">
    <div class="PriceCalculator__inner">
      <div class="PriceCalculator__content">
        <h2 class="PriceCalculator__title">{{ title }}</h2>
        <p class="PriceCalculator__description">{{ description }}</p>
        <ul class="PriceCalculator__factors">
          <li
            v-for="factor in factors"
            :key="factor.title"
            class="PriceCalculator__factor"
          >
            <h3 class="PriceCalculator__factor-title">{{ factor.title }}</h3>
            <p class="PriceCalculator__factor-text">{{ factor.text }}</p>
          </li>
        </ul>
      </div>

      <div class="PriceCalculator__card">
        <div class="PriceCalculator__card-head">
          <h3 class="PriceCalculator__card-title">Oblicz cenę</h3>
          <p class="PriceCalculator__card-subtitle">
            {{ hasKind ? 'Trzy proste kroki' : 'Dwa proste kroki' }} – cena
            przelicza się od&nbsp;razu.
          </p>
        </div>

        <fieldset v-if="hasKind" class="PriceCalculator__step">
          <legend
            class="PriceCalculator__step-title PriceCalculator__step-title--legend"
          >
            <span class="PriceCalculator__step-number">1</span>
            Wybierz rodzaj
          </legend>

          <div
            v-if="variants.length"
            :class="[
              'PriceCalculator__variants',
              {
                'PriceCalculator__variants--three': variants.length === 3,
              },
            ]"
          >
            <label
              v-for="item in variants"
              :key="item.suffix"
              :class="[
                'PriceCalculator__choice',
                { 'PriceCalculator__choice--active': variant === item.suffix },
              ]"
            >
              <input
                v-model="variant"
                class="PriceCalculator__radio"
                type="radio"
                :name="`${product}-variant`"
                :value="item.suffix"
              />
              <span class="PriceCalculator__choice-text">
                <span class="PriceCalculator__choice-label">
                  {{ item.label }}
                </span>
              </span>
            </label>
          </div>

          <label
            v-if="optionTable"
            :class="[
              'PriceCalculator__choice',
              { 'PriceCalculator__choice--active': optionOn },
            ]"
          >
            <input
              v-model="optionOn"
              class="PriceCalculator__checkbox"
              type="checkbox"
            />
            <span class="PriceCalculator__choice-text">
              <span class="PriceCalculator__choice-label">
                {{ option!.label }}
              </span>
            </span>
          </label>
        </fieldset>

        <div class="PriceCalculator__step">
          <p class="PriceCalculator__step-title">
            <span class="PriceCalculator__step-number">
              {{ hasKind ? 2 : 1 }}
            </span>
            Wpisz wymiar okna
          </p>

          <div class="PriceCalculator__fields">
            <label class="PriceCalculator__field">
              <span class="PriceCalculator__label">Szerokość</span>
              <span class="PriceCalculator__input-box">
                <input
                  v-model.number="width"
                  class="PriceCalculator__input"
                  type="number"
                  inputmode="numeric"
                  min="1"
                />
                <span class="PriceCalculator__unit">cm</span>
              </span>
            </label>
            <span class="PriceCalculator__times" aria-hidden="true">×</span>
            <label class="PriceCalculator__field">
              <span class="PriceCalculator__label">Wysokość</span>
              <span class="PriceCalculator__input-box">
                <input
                  v-model.number="height"
                  class="PriceCalculator__input"
                  type="number"
                  inputmode="numeric"
                  min="1"
                />
                <span class="PriceCalculator__unit">cm</span>
              </span>
            </label>
          </div>

          <p class="PriceCalculator__hint">{{ hint }}</p>
        </div>

        <div class="PriceCalculator__step">
          <p class="PriceCalculator__step-title">
            <span class="PriceCalculator__step-number">
              {{ hasKind ? 3 : 2 }}
            </span>
            Twoja cena za&nbsp;1&nbsp;sztukę
          </p>

          <div class="PriceCalculator__result" aria-live="polite">
            <template v-if="price">
              <div class="PriceCalculator__line">
                <span class="PriceCalculator__line-text">
                  <span class="PriceCalculator__line-label">
                    {{ table.name }}
                  </span>
                  <span v-if="table.note" class="PriceCalculator__line-note">
                    {{ table.note }}
                  </span>
                </span>
                <span class="PriceCalculator__line-price">
                  od {{ price }} zł
                </span>
              </div>
              <div class="PriceCalculator__line">
                <span class="PriceCalculator__line-text">
                  <span class="PriceCalculator__line-label">Montaż</span>
                  <span class="PriceCalculator__line-note">
                    Za&nbsp;jedną sztukę, wykonuje nasz monter
                  </span>
                </span>
                <span class="PriceCalculator__line-price">
                  od {{ table.montage }} zł
                </span>
              </div>
              <div class="PriceCalculator__total">
                <span class="PriceCalculator__total-label">
                  Razem z&nbsp;montażem
                </span>
                <span class="PriceCalculator__total-price">
                  od
                  <span class="PriceCalculator__total-amount">
                    {{ price + table.montage }}
                  </span>
                  zł brutto
                </span>
              </div>
              <p class="PriceCalculator__disclaimer">
                Wszystkie ceny są cenami brutto (z&nbsp;VAT). To cena
                orientacyjna – za&nbsp;najprostszą wersję w&nbsp;tym wymiarze.
                Ostateczna kwota zależy od&nbsp;materiału, systemu
                i&nbsp;dodatków.
              </p>
            </template>
            <template v-else>
              <p class="PriceCalculator__custom-title">
                Taki wymiar dobierzemy indywidualnie
              </p>
              <p class="PriceCalculator__disclaimer">
                Ten rozmiar wykracza poza standardową produkcję. Zadzwoń –
                podpowiemy, jakie rozwiązanie sprawdzi się w&nbsp;Twoim oknie.
              </p>
              <a href="tel:+48603630299" class="PriceCalculator__phone">
                Zadzwoń: 603 630 299
                <img
                  src="/icons/arrow.svg"
                  alt=""
                  aria-hidden="true"
                  class="PriceCalculator__phone-icon"
                />
              </a>
            </template>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import prices from '~/assets/content/price-calculator.json';

type PriceTable = {
  default: number[];
  widths: number[];
  heights: number[];
  prices: (number | null)[][];
  montage: number;
  name: string;
  what?: string;
  note?: string;
};

type Choice = { label: string; suffix: string };

const props = defineProps<{
  product: string;
  title: string;
  description: string;
  wholeWindow?: boolean;
}>();

const factors = [
  { title: 'Wymiar okna', text: 'Szerokość i wysokość okna.' },
  {
    title: 'Materiał i kolor',
    text: 'Od przepuszczających światło po zaciemniające.',
  },
  {
    title: 'Typ i rozmiar okna',
    text: 'Okno standardowe, balkonowe albo tarasowe.',
  },
  {
    title: 'Rodzaj montażu',
    text:
      props.product === 'plisy'
        ? 'Na skrzydle okna albo we wnęce.'
        : 'Na skrzydle okna, we wnęce, na ścianie albo do sufitu.',
  },
  {
    title: 'Liczba zamawianych sztuk',
    text: 'Jedna osłona czy komplet do całego mieszkania.',
  },
];

const tables = prices as Record<string, PriceTable>;
const variants =
  (
    {
      verticale: [
        {
          label: 'Pasy 127 mm',
          suffix: '',
        },
        {
          label: 'Pasy 89 mm',
          suffix: '-89',
        },
      ],
      'zaluzje-aluminiowe': [
        {
          label: 'Lamele 25 mm',
          suffix: '',
        },
        {
          label: 'Lamele 50 mm',
          suffix: '-50',
        },
      ],
      'zaluzje-drewniane': [
        {
          label: 'Lamele 25 mm',
          suffix: '',
        },
        {
          label: 'Lamele 50 mm',
          suffix: '-50',
        },
        {
          label: 'Lamele 65 mm',
          suffix: '-65',
        },
      ],
    } as Record<string, Choice[]>
  )[props.product] ?? [];
const option = (
  {
    'rolety-materialowe': {
      suffix: '-dachowe',
      label: 'Okno dachowe',
    },
    'zaluzje-aluminiowe': {
      suffix: '-z',
      label: 'Wersja zaciemniająca 100%',
    },
    'zaluzje-drewniane': {
      suffix: '-pcv',
      label: 'Lamele z PCV drewnopodobnego',
    },
  } as Record<string, Choice>
)[props.product];
const variant = ref('');
const optionOn = ref(false);
const optionTable = computed(
  () => option && tables[props.product + variant.value + option.suffix]
);
const hasKind = computed(() => variants.length > 0 || !!optionTable.value);
const table = computed(
  () =>
    (optionOn.value && optionTable.value) ||
    tables[props.product + variant.value]!
);

const width = ref(table.value.default[0]);
const height = ref(table.value.default[1]);
watch(
  () => table.value.default.join(),
  () => {
    [width.value, height.value] = table.value.default;
  }
);

// Wymiar zaokrąglamy w górę do najbliższego kroku cennika; poniżej minimum liczymy minimum.
const price = computed(() => {
  const { widths, heights, prices: grid } = table.value;
  const col = widths.findIndex((w) => w >= (width.value || 0));
  const row = heights.findIndex((h) => h >= (height.value || 0));
  return col < 0 || row < 0 ? null : grid[row]![col];
});

const hint = computed(() => {
  const [w, h] = table.value.default;
  const what =
    table.value.what ??
    (props.wholeWindow ? 'typowe okno' : 'jedno skrzydło typowego okna');
  return `Na start wpisaliśmy ${w} × ${h} cm – to ${what}.`;
});
</script>

<style scoped lang="scss">
@use './PriceCalculator.scss' as *;
</style>
