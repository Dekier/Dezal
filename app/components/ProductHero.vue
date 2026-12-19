<template>
  <section class="ProductHero__main-container">
    <div class="ProductHero__inner">
      <div class="ProductHero__content">
        <nav class="ProductHero__breadcrumbs" aria-label="Ścieżka nawigacji">
          <ol class="ProductHero__breadcrumbs-list">
            <li
              v-for="item in breadcrumbs"
              :key="item.to"
              class="ProductHero__breadcrumbs-item"
            >
              <span v-if="item.current" aria-current="page">
                {{ item.label }}
              </span>
              <NuxtLink
                v-else
                :to="item.to"
                class="ProductHero__breadcrumbs-link"
              >
                {{ item.label }}
              </NuxtLink>
            </li>
          </ol>
        </nav>
        <h1 class="ProductHero__title">
          <span
            v-for="(line, index) in titleLines"
            :key="index"
            class="ProductHero__title-line"
          >
            {{ line }}
          </span>
          <span class="ProductHero__title-suffix"> na wymiar w Poznaniu </span>
        </h1>
        <p
          v-for="(paragraph, index) in description"
          :key="index"
          class="ProductHero__description"
        >
          {{ paragraph }}
        </p>
        <div class="ProductHero__actions">
          <NuxtLink :to="primaryLink" class="ProductHero__primary-link">
            {{ primaryLabel }}
            <img
              src="/icons/arrow.svg"
              alt=""
              aria-hidden="true"
              class="ProductHero__link-icon"
            />
          </NuxtLink>
          <button
            type="button"
            class="ProductHero__text-link"
            @click="scrollToRealizations"
          >
            {{ secondaryLabel }}
          </button>
        </div>
      </div>
      <figure class="ProductHero__figure">
        <div class="ProductHero__image-wrap">
          <img
            :src="imageSrc"
            :alt="imageAlt"
            class="ProductHero__image"
            width="1300"
            height="975"
            loading="eager"
            fetchpriority="high"
          />
        </div>
        <figcaption class="ProductHero__caption">
          Zdjęcie z&nbsp;naszej realizacji
        </figcaption>
      </figure>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{
  titleLines: string[];
  description: string[];
  imageSrc: string;
  imageAlt: string;
  primaryLabel: string;
  primaryLink: string;
  secondaryLabel: string;
  realizationsId: string;
}>();

const breadcrumbs = useBreadcrumbItems({
  overrides: [
    { label: 'Strona główna' },
    { label: props.titleLines.join(' ') },
  ],
});

const scrollToRealizations = () => {
  document.getElementById(props.realizationsId)?.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  });
};
</script>

<style scoped lang="scss">
@use './ProductHero.scss' as *;
</style>
