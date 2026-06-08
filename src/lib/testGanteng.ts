export type GantengGender = "pria" | "wanita" | "ganda"

export interface GantengResult {
  nama: string
  pesan: string
}

// One message template per gender, keyed for DRY lookup (no branching).
const TEMPLATES: Record<GantengGender, (nilai: number) => string> = {
  pria: (n) => `ketampanan anda adalah: <b>${n}/100</b>`,
  wanita: (n) => `kecantikan anda adalah: <b>${n}/100</b>`,
  ganda: (n) =>
    `kamu itu... aku tidak tau, apa mungkin kamu mahkluk asing? tapi aku bisa menilai kok.... kamu itu <b>${n}/100</b>`
}

/** Random integer score in the inclusive range 50–100. */
export function nilaiAcak(): number {
  return Math.floor(Math.random() * 51) + 50
}

/** Build the result message for a gender and score. */
export function pesanGanteng(gender: GantengGender, nilai: number): string {
  return TEMPLATES[gender](nilai)
}
