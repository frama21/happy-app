<script setup lang="ts">
import { computed, ref } from "vue"
import PageLayout from "../components/PageLayout.vue"
import BaseCard from "../components/ui/BaseCard.vue"
import BaseButton from "../components/ui/BaseButton.vue"
import FormField from "../components/ui/FormField.vue"
import ResultBox from "../components/ui/ResultBox.vue"
import {
  hitungBeratIdeal,
  kategoriBerat,
  type BeratIdealResult,
  type Gender
} from "../lib/beratIdeal"

const nama = ref("")
const gender = ref<Gender>("pria")
const tinggi = ref("")
const berat = ref("")
const result = ref<BeratIdealResult | null>(null)

const isValid = computed(
  () =>
    nama.value.trim() !== "" &&
    Number(tinggi.value) > 0 &&
    Number(berat.value) > 0
)

// The height/weight fields use type="text" + inputmode (not type="number")
// because Electron crashes the renderer/GPU compositor when it has to paint the
// native number-input spin button on some Windows GPU drivers. This keeps the
// numeric keypad on mobile and filters input to digits + a single separator so
// Number() still parses cleanly.
function onlyNumeric(value: string): string {
  const cleaned = value.replace(/[^0-9.]/g, "")
  const [whole, ...rest] = cleaned.split(".")
  return rest.length ? `${whole}.${rest.join("")}` : whole
}

function hitung() {
  if (!isValid.value) return
  const t = Number(tinggi.value)
  const b = Number(berat.value)
  const ideal = hitungBeratIdeal(gender.value, t)
  result.value = {
    nama: nama.value.trim(),
    tinggi: t,
    berat: b,
    ideal,
    kategori: kategoriBerat(b, ideal)
  }
}

function reset() {
  result.value = null
  nama.value = ""
  gender.value = "pria"
  tinggi.value = ""
  berat.value = ""
}
</script>

<template>
  <PageLayout
    title="Berat Badan Ideal"
    subtitle="Cari tahu berat badan idealmu."
  >
    <!-- Input form -->
    <BaseCard v-if="!result">
      <form class="space-y-5 p-6 sm:p-8" @submit.prevent="hitung">
        <FormField label="Nama" input-id="nama">
          <input
            id="nama"
            v-model="nama"
            type="text"
            placeholder="Nama kamu"
            class="field"
          />
        </FormField>

        <FormField label="Jenis Kelamin" input-id="gender">
          <select id="gender" v-model="gender" class="field">
            <option value="pria">Pria</option>
            <option value="wanita">Wanita</option>
          </select>
        </FormField>

        <FormField label="Tinggi Badan (cm)" input-id="tinggi">
          <input
            id="tinggi"
            :value="tinggi"
            type="text"
            inputmode="decimal"
            autocomplete="off"
            placeholder="cth. 170"
            class="field"
            @input="tinggi = onlyNumeric(($event.target as HTMLInputElement).value)"
          />
        </FormField>

        <FormField label="Berat Badan (kg)" input-id="berat">
          <input
            id="berat"
            :value="berat"
            type="text"
            inputmode="decimal"
            autocomplete="off"
            placeholder="cth. 65"
            class="field"
            @input="berat = onlyNumeric(($event.target as HTMLInputElement).value)"
          />
        </FormField>

        <BaseButton type="submit" :disabled="!isValid">Hitung</BaseButton>
      </form>
    </BaseCard>

    <!-- Result -->
    <BaseCard v-if="result">
      <div class="space-y-5 p-6 sm:p-8">
        <ResultBox>
          <p class="font-semibold text-gray-900 text-xl">
            Halo, {{ result.nama }}! 👋
          </p>
          <p class="mt-2 text-xl">
            Tinggi Badan: <strong>{{ result.tinggi }} cm</strong>
          </p>
          <p class="mt-2 text-xl">
            Berat Badan:
            <strong>{{ result.berat }} kg</strong>
          </p>
          <p class="mt-2 text-xl">
            Berat Badan Ideal anda adalah:
            <strong>{{ result.ideal }} kg</strong>
          </p>
          <p class="mt-5 font-medium text-blue-700 text-3xl">
            {{ result.kategori }}
          </p>
        </ResultBox>

        <BaseButton variant="secondary" @click="reset">Kembali</BaseButton>
      </div>
    </BaseCard>
  </PageLayout>
</template>
