<script setup lang="ts">
import { computed, ref } from "vue"
import PageLayout from "../components/PageLayout.vue"
import BaseCard from "../components/ui/BaseCard.vue"
import { toAlay } from "../lib/alay"

const input = ref("")
const output = computed(() => toAlay(input.value))

const copied = ref(false)
async function copyOutput() {
  try {
    await navigator.clipboard.writeText(output.value)
    copied.value = true
    window.setTimeout(() => (copied.value = false), 1500)
  } catch {
    // Clipboard unavailable (e.g. insecure origin / denied permission) — ignore.
  }
}
</script>

<template>
  <PageLayout
    title="Alay Generator"
    subtitle="Ubah teks biasa jadi bahasa alay seketika."
  >
    <BaseCard>
      <div
        class="grid divide-y divide-gray-200 md:grid-cols-2 md:divide-x md:divide-y-0"
      >
        <!-- Input panel -->
        <section class="p-5">
          <div class="mb-2 flex items-center justify-between">
            <h2 class="text-sm font-semibold text-gray-500">Teks Asli</h2>
            <span class="text-xs text-gray-400"
              >{{ input.length }} karakter</span
            >
          </div>
          <label for="alay-input" class="sr-only">Teks asli</label>
          <textarea
            id="alay-input"
            v-model="input"
            rows="6"
            placeholder="Ketik sesuatu di sini..."
            class="w-full resize-none border-0 p-0 text-lg text-gray-900 outline-none placeholder:text-gray-300"
          />
        </section>

        <!-- Output panel -->
        <section class="bg-gray-50 p-5">
          <div class="mb-2 flex items-center justify-between">
            <h2 class="text-sm font-semibold text-blue-600">Bahasa Alay</h2>
            <button
              v-if="output"
              type="button"
              class="rounded px-2 py-1 text-xs font-medium text-blue-600 transition hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              @click="copyOutput"
            >
              {{ copied ? "Tersalin!" : "Salin" }}
            </button>
          </div>
          <p
            class="min-h-36 text-lg wrap-break-word whitespace-pre-wrap text-gray-900"
          >
            <span v-if="output">{{ output }}</span>
            <span v-else class="text-gray-300"
              >Hasil terjemahan muncul di sini...</span
            >
          </p>
        </section>
      </div>
    </BaseCard>
  </PageLayout>
</template>
