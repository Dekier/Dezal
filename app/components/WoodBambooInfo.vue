<template>
  <section class="WoodBambooInfo__main-container">
    <div class="WoodBambooInfo__inner">
      <div class="WoodBambooInfo__head">
        <p class="WoodBambooInfo__label">Informacja producenta</p>
        <h2 class="WoodBambooInfo__title">
          Drewno i&nbsp;bambus – materiał naturalny
        </h2>
        <p class="WoodBambooInfo__intro">
          Lamele z&nbsp;drewna i&nbsp;bambusa „oddychają” także
          po&nbsp;wyprodukowaniu. Dlatego każda listwa może się nieco różnić
          i&nbsp;delikatnie pracować – to naturalna cecha tych materiałów,
          a&nbsp;nie wada.
        </p>
      </div>

      <ul class="WoodBambooInfo__cards">
        <li
          v-for="card in cards"
          :key="card.title"
          class="WoodBambooInfo__card"
        >
          <p class="WoodBambooInfo__tag">{{ card.tag }}</p>
          <h3 class="WoodBambooInfo__card-title">{{ card.title }}</h3>
          <p class="WoodBambooInfo__card-text">{{ card.text }}</p>
        </li>
      </ul>

      <p class="WoodBambooInfo__foot">
        Drobne odkształcenia lamel z&nbsp;drewna i&nbsp;bambusa mieszczą się
        w&nbsp;tolerancjach standardu materiałowego producenta (PS040MC) oraz
        normy EN-13120.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
const cards = [
  {
    tag: 'Do 72 godzin',
    title: 'Aklimatyzacja po montażu',
    text: 'Drewno i bambus chłoną i oddają wilgoć z powietrza. Zanim dopasują się do warunków w pomieszczeniu, lamele mogą się lekko wygiąć. Trwa to od kilku godzin do 72 godzin – potem wracają do prostej pozycji.',
  },
  {
    tag: 'Stałe warunki',
    title: 'Unikaj gwałtownych zmian',
    text: 'Aklimatyzacja może się powtórzyć, gdy temperatura lub wilgotność w pomieszczeniu szybko się zmieni. Przy bardzo dużych i częstych zmianach lamele mogą odkształcić się na stałe.',
  },
  {
    tag: 'Ciemne kolory',
    title: 'Słońce i wysoka temperatura',
    text: 'Ciemne lamele, np. czarne czy grafitowe, nagrzewają się mocniej niż jasne i szybciej reagują na ciepło. W pełnym słońcu i upale drewno lub bambus mogą się przesuszyć i trwale odkształcić.',
  },
];
</script>

<style scoped lang="scss">
@use './WoodBambooInfo.scss' as *;
</style>
