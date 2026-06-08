<script setup lang="ts">
import AppCard from "../components/AppCard.vue"
import { apps } from "../data/apps"
</script>

<template>
  <div class="mx-auto max-w-4xl px-4 py-8">
    <header class="mb-6 text-center">
      <h1 class="text-4xl font-normal text-white">Happy App :)</h1>
    </header>

    <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
      <AppCard
        v-for="(app, index) in apps"
        :key="app.to"
        :class="{
          'md:col-span-2': index === apps.length - 1 && apps.length % 2 === 1
        }"
        :to="app.to"
        :image="app.image"
        :alt="app.alt"
        :description="app.description"
      />
    </div>
  </div>
</template>
