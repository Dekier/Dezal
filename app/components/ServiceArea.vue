<template>
  <section class="ServiceArea__main-container">
    <div class="ServiceArea__inner">
      <div class="ServiceArea__content">
        <h2 class="ServiceArea__title">
          Montujemy {{ product }} w&nbsp;Poznaniu i&nbsp;okolicach
        </h2>
        <p class="ServiceArea__description">
          Dojeżdżamy do Poznania i&nbsp;12&nbsp;gmin wokół miasta.
        </p>
      </div>

      <svg
        class="ServiceArea__map"
        :viewBox="`0 0 ${area.width} ${area.height}`"
        role="img"
        aria-labelledby="service-area-map-title"
      >
        <title id="service-area-map-title">
          Mapa: Poznań i gminy, w których montujemy
          {{ product }}
        </title>
        <path
          v-for="gmina in area.gminy"
          :key="gmina.name"
          :d="gmina.path"
          :class="[
            'ServiceArea__gmina',
            { 'ServiceArea__gmina--city': gmina.name === 'Poznań' },
          ]"
        />
        <text
          v-for="gmina in area.gminy"
          :key="`label-${gmina.name}`"
          :x="gmina.x"
          :y="gmina.y"
          :class="[
            'ServiceArea__label',
            { 'ServiceArea__label--city': gmina.name === 'Poznań' },
          ]"
        >
          {{ gmina.name }}
        </text>
        <g :transform="`translate(${area.pin.x} ${area.pin.y})`">
          <rect
            class="ServiceArea__pin-card"
            x="-34"
            y="-84"
            width="68"
            height="32"
            rx="8"
          />
          <text class="ServiceArea__pin-name" y="-68">DEŻAL</text>
          <path
            class="ServiceArea__pin"
            transform="translate(-15 -42)"
            d="M15 0A15 15 0 0 0 0 15c0 11 15 27 15 27s15-16 15-27A15 15 0 0 0 15 0Z M20 15a5 5 0 1 0-10 0a5 5 0 1 0 10 0Z"
          />
        </g>
      </svg>
    </div>
  </section>
</template>

<script setup lang="ts">
import area from '~/assets/content/service-area.json';

defineProps<{
  product: string;
}>();
</script>

<style lang="scss" scoped>
@use './ServiceArea.scss' as *;
</style>
