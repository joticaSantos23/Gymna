<template>

<q-page padding>

<h2>Hombro</h2>

<div class="row q-col-gutter-lg">

<div class="col-12 col-md-6">

<ExerciseCard
titulo="Press militar"
descripcion="4x10 - Ejercicio base para ganar fuerza y masa en los hombros y tríceps."
video="https://www.youtube.com/embed/B-aVuyhvLHU"
/>

</div>

<div class="col-12 col-md-6">

<ExerciseCard
titulo="Elevaciones laterales"
descripcion="4x12 - Aísla el deltoides lateral para dar amplitud a los hombros."
video="https://www.youtube.com/embed/3VcKaXpzqRo"

/>

</div>

<div class="col-12 col-md-6">

<ExerciseCard
titulo="Elevaciones frontales"
descripcion="4x12 - Trabaja la parte frontal del hombro y mejora la fuerza en empujes."
video="https://www.youtube.com/embed/-t7fuZ0KhDA"
/>

</div>

<div class="col-12 col-md-6">

<ExerciseCard
titulo="Pájaros (deltoide posterior)"
descripcion="4x12 - Fortalece la parte trasera del hombro y mejora la postura."
video="https://www.youtube.com/embed/6yMdhi2DVao"
/>

</div>

</div>

</q-page>

</template>

<script setup>

import ExerciseCard from 'components/ExerciseCard.vue'

</script>