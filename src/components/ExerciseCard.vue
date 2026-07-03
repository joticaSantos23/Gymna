<template>

<q-card class="my-card">

<q-video
:src="video"
/>

<q-card-section>

<div class="text-h6">

{{ titulo }}

</div>

<div>

{{ descripcion }}

</div>

</q-card-section>

</q-card>

</template>

<script setup>

defineProps({

titulo:String,

descripcion:String,

video:String

})

</script>

<style scoped>

.my-card{

border-radius:20px;

}

</style>