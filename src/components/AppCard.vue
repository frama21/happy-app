<script setup lang="ts">
defineProps<{
  to: string
  image: string
  alt?: string
  description: string
}>()
</script>

<template>
  <RouterLink
    :to="to"
    class="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500"
  >
    <article
      class="overflow-hidden rounded-xl bg-white shadow-md transition-shadow duration-300 hover:shadow-xl"
    >
      <img
        :src="image"
        :alt="alt"
        loading="lazy"
        class="block w-full bg-gray-100"
      />
      <div class="p-5 text-gray-900">
        <p class="leading-relaxed">{{ description }}</p>
      </div>
    </article>
  </RouterLink>
</template>
