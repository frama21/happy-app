<script setup lang="ts">
import { computed, ref } from "vue"
import PageLayout from "../components/PageLayout.vue"
import BaseCard from "../components/ui/BaseCard.vue"
import BaseButton from "../components/ui/BaseButton.vue"
import FormField from "../components/ui/FormField.vue"
import ResultBox from "../components/ui/ResultBox.vue"
import {
  nilaiAcak,
  pesanGanteng,
  type GantengGender,
  type GantengResult
} from "../lib/testGanteng"

const nama = ref("")
const gender = ref<GantengGender>("pria")
const result = ref<GantengResult | null>(null)

const isValid = computed(() => nama.value.trim() !== "")

function nilai() {
  if (!isValid.value) return
  result.value = {
    nama: nama.value.trim(),
    pesan: pesanGanteng(gender.value, nilaiAcak())
  }
}

function reset() {
  result.value = null
  nama.value = ""
  gender.value = "pria"
}
</script>

<template>
  <PageLayout
    title="Test Ganteng"
    subtitle="Seberapa ganteng / cantik kamu hari ini?"
  >
    <!-- Input form -->
    <BaseCard v-if="!result">
      <form class="space-y-5 p-6 sm:p-8" @submit.prevent="nilai">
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
            <option value="ganda">Ganda</option>
          </select>
        </FormField>

        <BaseButton type="submit" :disabled="!isValid">Nilai Aku!</BaseButton>
      </form>
    </BaseCard>

    <!-- Result -->
    <BaseCard v-if="result">
      <div class="space-y-5 p-6 sm:p-8">
        <ResultBox>
          <p class="font-bold text-gray-900 text-xl">
            Halo, {{ result.nama }}! 👋
          </p>
          <p class="mt-2 text-2xl" v-html="result.pesan" />
        </ResultBox>

        <BaseButton variant="secondary" @click="reset">Kembali</BaseButton>
      </div>
    </BaseCard>
  </PageLayout>
</template>
