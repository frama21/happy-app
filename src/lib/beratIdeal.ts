export type Gender = "pria" | "wanita"

export interface BeratIdealResult {
  nama: string
  tinggi: number
  berat: number
  ideal: number
  kategori: string
}

// Broca formula: ideal weight = (height - 100) minus a gender-based reduction.
const REDUCTION: Record<Gender, number> = { pria: 0.1, wanita: 0.15 }

/** Ideal body weight in kg, rounded to one decimal. */
export function hitungBeratIdeal(gender: Gender, tinggi: number): number {
  const base = tinggi - 100
  const ideal = base - base * REDUCTION[gender]
  return Math.round(ideal * 10) / 10
}

/** Verdict comparing the actual weight against the ideal (±10% tolerance). */
export function kategoriBerat(berat: number, ideal: number): string {
  const toleransi = ideal * 0.1
  if (berat < ideal - toleransi) return "Anda Kurang Ideal"
  if (berat > ideal + toleransi) return "Anda Idealnya Kelebihan"
  return "Berat Badan Anda Ideal"
}
