// Images are imported (not referenced from /public) so Vite fingerprints them
// and emits base-aware URLs — absolute for the web build, relative for the
// Electron file:// build — making them work in both the browser and the app.
import beratIdealImg from "../assets/img/bi.jpg"
import alayGenImg from "../assets/img/ag.jpg"
import testGantengImg from "../assets/img/tg.jpg"

export interface AppLink {
  to: string
  image: string
  alt: string
  description: string
}

// The "Happy App" mini-apps shown on the landing page.
export const apps: AppLink[] = [
  {
    to: "/berat-ideal",
    image: beratIdealImg,
    alt: "Berat Ideal",
    description:
      "Aplikasi ini cocok buat kamu kamu yang belum tau berat ideal kamu dan cocok buat orang yang suka bulak balik ke timbangan"
  },
  {
    to: "/alay-gen",
    image: alayGenImg,
    alt: "Alay Generator",
    description:
      "Aplikasi konversi dari kata biasa ke kata kata yang alay, cocok buat kamu yang lagi deketin gebetan tapi pingin nge kode tarik gak paruguh"
  },
  {
    to: "/test-ganteng",
    image: testGantengImg,
    alt: "Test Ganteng",
    description:
      "Aplikasi ini cocok buat kamu kamu yang agak kepedean hidupnya dan kurang percaya diri sama kegantengan dan cantiknya"
  }
]
