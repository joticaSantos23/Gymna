<template>
  <q-layout view="lHh Lpr lFf">

    <q-header elevated class="bg-red-10 text-white">

      <q-toolbar>

        <q-toolbar-title>

           THE REAL POWER

        </q-toolbar-title>

        <q-btn flat to="/" label="Inicio"/>

        <q-btn flat to="/pecho" label="Pecho"/>

        <q-btn flat to="/espalda" label="Espalda"/>

        <q-btn flat to="/pierna" label="Pierna"/>

        <q-btn flat to="/hombro" label="Hombro"/>

      </q-toolbar>

    </q-header>

    <q-page-container>

      <router-view/>

    </q-page-container>

  </q-layout>
</template>