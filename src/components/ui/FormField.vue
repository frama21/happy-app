<script setup lang="ts">
defineProps<{ label: string; inputId: string }>()
</script>

<template>
  <div class="space-y-1.5">
    <label :for="inputId" class="block text-sm font-medium text-gray-700">
      {{ label }}
    </label>
    <slot />
  </div>
</template>
