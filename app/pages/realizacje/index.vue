<template>
  <div class="Realization__main-container">
    <div class="Realization__title-container-background">
      <div class="Realization__title-container">
        <h1 class="Realization__title">Poznaj nasze realizacje</h1>
        <p class="Realization__description">
          Nasze realizacje to nie tylko piękne i estetyczne, ale także
          funkjonalne i trwałe rozwiązania. Dzięki naszej wiedzy i
          doświadczeniu, jesteśmy w stanie doradzić w wyborze najlepszego
          rozwiązania dla Twojego mieszkania, domu czy firmy. Stawiamy na
          jakość, dlatego korzystamy tylko z najlepszych materiałów i urządzeń.
        </p>
      </div>
    </div>

    <div class="Realization__center-container">
      <div class="Realization__toolbar">
        <details
          v-for="group in groups"
          :key="group.key"
          ref="selects"
          :class="[
            'Realization__select',
            { 'Realization__select--active': group.current },
          ]"
        >
          <summary class="Realization__select-button">
            {{ group.name }}:
            <strong class="Realization__select-value">
              {{ group.currentLabel }}
            </strong>
            <svg
              class="Realization__select-arrow"
              viewBox="0 0 16 16"
              aria-hidden="true"
            >
              <path d="M4 6l4 4 4-4" />
            </svg>
          </summary>
          <ul class="Realization__select-list">
            <li v-for="option in group.options" :key="option.label">
              <span
                v-if="!option.count"
                class="Realization__select-option Realization__select-option--empty"
              >
                {{ option.label }}
                <span class="Realization__select-count">0</span>
              </span>
              <NuxtLink
                v-else
                :to="{ query: option.query }"
                replace
                :class="[
                  'Realization__select-option',
                  {
                    'Realization__select-option--active':
                      option.slug === group.current,
                  },
                ]"
              >
                {{ option.label }}
                <span class="Realization__select-count">
                  {{ option.count }}
                </span>
              </NuxtLink>
            </li>
          </ul>
        </details>

        <p class="Realization__summary">
          {{ filteredImages.length }} {{ realizationsWord }}
          <NuxtLink
            v-if="currentType || currentRoom"
            :to="{ query: {} }"
            replace
            class="Realization__clear"
          >
            Wyczyść
          </NuxtLink>
        </p>
      </div>

      <p v-if="!filteredImages.length" class="Realization__empty">
        Nie mamy jeszcze zdjęć dla tych filtrów.
        <NuxtLink :to="{ query: {} }" replace class="Realization__clear">
          Pokaż wszystkie
        </NuxtLink>
      </p>

      <div class="Realization__projects">
        <div
          v-for="(imageData, index) in filteredImages"
          :key="imageData.url"
          class="Realization__project"
          :style="getGridStyle(index)"
        >
          <img
            :src="imageData.url"
            class="Realization__project-image"
            :alt="imageData.caption"
            :title="imageData.caption"
            @click="showBigGallery(index)"
          />
          <span class="Realization__zoom" aria-hidden="true">
            <span class="Realization__zoom-caption">
              {{ imageData.caption }}
            </span>
            <span class="Realization__zoom-label">Powiększ</span>
          </span>
        </div>
      </div>
    </div>

    <Gallery
      v-if="activeGallery"
      :index="activeImageIndex"
      :images="filteredImages"
      @exit="exitGallery"
      @nextImage="nextImage"
      @beforeImage="beforeImage"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import Gallery from '~/components/Gallery.vue';
import roomTags from '~/assets/content/realizations-rooms.json';

const products = [
  {
    label: 'Rolety dzień-noc',
    value: 'rolety-dzień-noc',
    type: 'rolety-dzien-noc',
  },
  {
    label: 'Rolety materiałowe',
    value: 'rolety-materiałowe',
    type: 'rolety-materialowe',
  },
  {
    label: 'Rolety rzymskie',
    value: 'żaluzje-rzymskie',
    type: 'rolety-rzymskie',
  },
  { label: 'Plisy', value: 'PLISY', type: 'plisy' },
  {
    label: 'Żaluzje drewniane',
    value: 'zaluzje-drewniane',
    type: 'zaluzje-drewniane',
  },
  {
    label: 'Żaluzje aluminiowe',
    value: 'zaluzje-aluminiowe',
    type: 'zaluzje-aluminiowe',
  },
  { label: 'Verticale', value: 'VERTICALE', type: 'verticale' },
  { label: 'Moskitiery', value: 'MASKITIERY', type: 'moskitiery' },
];

const rooms = [
  { label: 'Salon', slug: 'salon', where: 'w salonie' },
  { label: 'Kuchnia', slug: 'kuchnia', where: 'w kuchni' },
  { label: 'Jadalnia', slug: 'jadalnia', where: 'w jadalni' },
  { label: 'Sypialnia', slug: 'sypialnia', where: 'w sypialni' },
  { label: 'Pokój dziecka', slug: 'pokoj-dziecka', where: 'w pokoju dziecka' },
  { label: 'Łazienka', slug: 'lazienka', where: 'w łazience' },
  { label: 'Biuro i gabinet', slug: 'biuro', where: 'w biurze' },
  { label: 'Ogród zimowy', slug: 'ogrod-zimowy', where: 'w ogrodzie zimowym' },
  { label: 'Poddasze', slug: 'poddasze', where: 'na poddaszu' },
];

const layouts = {
  mobile: [{ col: 1, row: 2 }],
  tablet: [
    { col: 2, row: 2 },
    { col: 2, row: 1 },
    { col: 1, row: 2 },
    { col: 1, row: 2 },
    { col: 1, row: 2 },
    { col: 1, row: 2 },
  ],
  desktop: [
    { col: 2, row: 2 },
    { col: 4, row: 2 },
    { col: 2, row: 2 },
    { col: 1, row: 2 },
    { col: 3, row: 2 },
    { col: 3, row: 2 },
    { col: 1, row: 2 },
  ],
};

const currentLayout = ref(layouts.mobile);

const updateLayout = () => {
  const width = window.innerWidth;
  if (width > 1170) {
    currentLayout.value = layouts.desktop;
  } else if (width > 768) {
    currentLayout.value = layouts.tablet;
  } else {
    currentLayout.value = layouts.mobile;
  }
};

const selects = ref<HTMLDetailsElement[]>([]);
// <details> nie zamyka się sam po kliknięciu obok ani po wyborze opcji
const closeSelects = (event?: Event) => {
  selects.value.forEach((el) => {
    if (!event || !el.contains(event.target as Node)) el.open = false;
  });
};

onMounted(() => {
  updateLayout();
  window.addEventListener('resize', updateLayout);
  document.addEventListener('click', closeSelects);
});

onUnmounted(() => {
  window.removeEventListener('resize', updateLayout);
  document.removeEventListener('click', closeSelects);
});

const getGridStyle = (index: number) => {
  const layout = currentLayout.value[index % currentLayout.value.length];
  return {
    gridColumn: `span ${layout.col}`,
    gridRow: `span ${layout.row}`,
  };
};

const route = useRoute();
const currentType = computed(() =>
  products.some((p) => p.type === route.query.type) ? route.query.type : null
);
const currentRoom = computed(() =>
  rooms.some((r) => r.slug === route.query.room) ? route.query.room : null
);
watch(
  () => route.fullPath,
  () => closeSelects()
);
const activeGallery = ref(false);
const activeImageIndex = ref(null);

// Funkcja pomocnicza do generowania linków (od max do min)
const generateImages = (
  urlTemplate: string,
  category: string,
  min: number,
  max: number
) => {
  const result = [];
  // Pętla iteruje w dół, aby zdjęcia wyświetlały się od najwyższego numeru
  const product = products.find((p) => p.value === category);
  for (let i = max; i >= min; i--) {
    const url = urlTemplate.replace('{n}', i.toString());
    const stem = url.split('dezal-poznan-')[1].replace('.webp', '');
    const room = rooms.find((r) => r.slug === roomTags[stem]);
    result.push({
      url,
      category,
      type: product.type,
      room: room?.slug ?? null,
      caption: room
        ? `${product.label} ${room.where}`
        : `${product.label} – realizacja DEŻAL`,
    });
  }
  return result;
};

// Generowanie całej listy za pomocą funkcji pomocniczej
const imagesData = ref([
  ...generateImages(
    '/images/rolety/dezal-poznan-roleta-dzien-noc-{n}.webp',
    'rolety-dzień-noc',
    1,
    22
  ),
  ...generateImages(
    '/images/plisy/dezal-poznan-plisa-{n}.webp',
    'PLISY',
    1,
    39
  ),
  ...generateImages(
    '/images/rolety/dezal-poznan-roleta-materialowa-{n}.webp',
    'rolety-materiałowe',
    1,
    22
  ),
  ...generateImages(
    '/images/rolety/dezal-poznan-roleta-rzymska-{n}.webp',
    'żaluzje-rzymskie',
    0,
    12
  ),
  ...generateImages(
    '/images/zaluzje/dezal-poznan-zaluzja-drewniana-{n}.webp',
    'zaluzje-drewniane',
    1,
    25
  ),
  ...generateImages(
    '/images/zaluzje/dezal-poznan-zaluzja-aluminiowa-{n}.webp',
    'zaluzje-aluminiowe',
    1,
    11
  ),
  ...generateImages(
    '/images/verticale/dezal-poznan-roleta-verticale-{n}.webp',
    'VERTICALE',
    1,
    2
  ),
  ...generateImages(
    '/images/moskitiery/dezal-poznan-moskitiera-{n}.webp',
    'MASKITIERY',
    1,
    3
  ),
]);

const countFor = (type, room) =>
  imagesData.value.filter(
    (img) => (!type || img.type === type) && (!room || img.room === room)
  ).length;

const filteredImages = computed(() =>
  imagesData.value.filter(
    (img) =>
      (!currentType.value || img.type === currentType.value) &&
      (!currentRoom.value || img.room === currentRoom.value)
  )
);

const queryWith = (key, value) => {
  const query = {
    type: currentType.value,
    room: currentRoom.value,
    [key]: value,
  };
  return Object.fromEntries(Object.entries(query).filter(([, v]) => v));
};

const groups = computed(() => [
  {
    key: 'type',
    name: 'Produkt',
    current: currentType.value,
    currentLabel:
      products.find((p) => p.type === currentType.value)?.label ?? 'Wszystkie',
    options: [{ label: 'Wszystkie', type: null }, ...products].map((p) => ({
      label: p.label,
      slug: p.type,
      query: queryWith('type', p.type),
      count: countFor(p.type, currentRoom.value),
    })),
  },
  {
    key: 'room',
    name: 'Pomieszczenie',
    current: currentRoom.value,
    currentLabel:
      rooms.find((r) => r.slug === currentRoom.value)?.label ?? 'Wszystkie',
    options: [{ label: 'Wszystkie', slug: null }, ...rooms].map((r) => ({
      label: r.label,
      slug: r.slug,
      query: queryWith('room', r.slug),
      count: countFor(currentType.value, r.slug),
    })),
  },
]);

const realizationsWord = computed(() => {
  const n = filteredImages.value.length;
  if (n === 1) return 'realizacja';
  const last = n % 10;
  const lastTwo = n % 100;
  return last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)
    ? 'realizacje'
    : 'realizacji';
});

const showBigGallery = (index) => {
  activeGallery.value = true;
  activeImageIndex.value = index;
};

const exitGallery = () => {
  activeGallery.value = false;
};

const nextImage = () => {
  activeImageIndex.value =
    (activeImageIndex.value + 1) % filteredImages.value.length;
};

const beforeImage = () => {
  activeImageIndex.value =
    (activeImageIndex.value - 1 + filteredImages.value.length) %
    filteredImages.value.length;
};

useHead({
  title: 'Nasze Realizacje: Rolety, Plisy, Żaluzje Poznań',
  htmlAttrs: {
    lang: 'pl',
  },
  meta: [
    {
      name: 'description',
      content:
        'Zobacz galerię naszych realizacji w Poznaniu i okolicach. Montujemy rolety, plisy, żaluzje i moskitiery na wymiar. Zainspiruj się naszymi projektami!',
    },
    {
      property: 'og:title',
      content: 'Nasze Realizacje: Rolety, Plisy, Żaluzje Poznań',
    },
    {
      property: 'og:description',
      content:
        'Zobacz galerię naszych realizacji w Poznaniu i okolicach. Montujemy rolety, plisy, żaluzje i moskitiery na wymiar. Zainspiruj się naszymi projektami!',
    },
    {
      property: 'og:image',
      content:
        'https://dezalroletypoznan.pl/images/rolety/dezal-poznan-roleta-dzien-noc-2.webp',
    },
    {
      property: 'og:image:alt',
      content: 'Nasze realizacje - Rolety dzień noc w Poznaniu',
    },
  ],
  canonical: 'https://dezalroletypoznan.pl/realizacje',
});
</script>

<style lang="scss" scoped>
@use './index.scss' as *;
</style>
