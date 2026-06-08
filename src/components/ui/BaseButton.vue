<script setup lang="ts">
import { computed } from "vue"

const props = withDefaults(
  defineProps<{
    type?: "button" | "submit" | "reset"
    variant?: "primary" | "secondary"
  }>(),
  { type: "button", variant: "primary" }
)

const variantClasses = computed(() =>
  props.variant === "secondary"
    ? "bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-gray-300 focus-visible:ring-gray-400"
    : "bg-blue-600 text-white shadow-sm hover:bg-blue-700 active:bg-blue-800 focus-visible:ring-blue-500"
)
</script>

<template>
  <button
    :type="type"
    :class="[
      'w-full rounded-lg px-4 py-2.5 font-medium transition disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
      variantClasses
    ]"
  >
    <slot />
  </button>
</template>
