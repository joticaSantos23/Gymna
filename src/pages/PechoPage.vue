<template>

<q-page padding>

<h2>Pecho</h2>

<div class="row q-col-gutter-lg">

<div class="col-12 col-md-6">

<ExerciseCard
titulo="Press banca"
descripcion="4x10"
video="https://www.youtube.com/embed/rT7DgCr-3pg"
/>

</div>

<div class="col-12 col-md-6">

<ExerciseCard
titulo="Press inclinado"
descripcion="4x12"
video="https://www.youtube.com/embed/8iPEnn-ltC8"
/>

</div>

<div class="col-12 col-md-6">

<ExerciseCard
titulo="Aperturas"
descripcion="3x15"
video="https://www.youtube.com/embed/eozdVDA78K0"
/>

</div>

<div class="col-12 col-md-6">

<ExerciseCard
titulo="Fondos"
descripcion="3x12"
video="https://www.youtube.com/embed/2z8JmcrW-As"
/>

</div>

</div>

</q-page>

</template>

<script setup>

import ExerciseCard from 'components/ExerciseCard.vue'

</script>