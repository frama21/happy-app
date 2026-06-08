<script setup lang="ts">
defineProps<{ title: string; subtitle?: string }>()
</script>

<template>
  <div class="mx-auto max-w-2xl px-4 py-8 sm:py-12">
    <header class="mb-6">
      <RouterLink
        to="/"
        class="mb-4 inline-flex items-center gap-1 text-sm font-medium text-white/80 transition hover:text-white focus-visible:underline focus-visible:outline-none"
      >
        <span aria-hidden="true">←</span> Beranda
      </RouterLink>
      <h1 class="text-3xl font-bold text-white sm:text-4xl">{{ title }}</h1>
      <p v-if="subtitle" class="mt-1 text-white/80">{{ subtitle }}</p>
    </header>

    <slot />
  </div>
</template>
