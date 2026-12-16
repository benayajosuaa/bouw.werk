import { works } from "./studio";

export type Category = "Eksterior" | "Interior";
export interface Project {
  id: string;
  category: Category;
  file: string;
  width: number;
  height: number;
  title: string;
  alt: string;
  text: string;
}
export const projects: Project[] = [
  ...works.map((work, i) => ({
    ...work,
    id: "fasad-" + (i + 1),
    category: "Eksterior" as const,
    height: work.width,
    alt: work.text,
  })),
  {
    id: "taman-air",
    category: "Eksterior",
    file: "/eksterior/4.jpeg",
    width: 2560,
    height: 1704,
    title: "Taman Air Melingkar",
    alt: "Pancuran di tengah kolam bundar yang dilingkari tanaman merah dan hijau.",
    text: "Deretan tanaman rendah mengikuti lengkung kolam, menyisakan pandangan terbuka ke pancuran di tengah taman.",
  },
  {
    id: "kolam",
    category: "Eksterior",
    file: "/eksterior/5.jpeg",
    width: 4000,
    height: 3000,
    title: "Kolam dengan Taman Dinding",
    alt: "Kolam biru di bawah deretan tanaman gantung pada dinding putih.",
    text: "Empat kelompok tanaman memberi ritme pada bidang putih yang memanjang di sisi kolam.",
  },
  {
    id: "dapur",
    category: "Interior",
    file: "/interior/1.jpg.webp",
    width: 1440,
    height: 1920,
    title: "Dapur Sudut",
    alt: "Meja dapur putih berbentuk L dengan kabinet bermotif kayu dan dinding gelap.",
    text: "Meja putih mempertemukan area cuci dan kompor di sudut ruang. Bidang gelap di belakangnya menegaskan garis meja.",
  },
  {
    id: "ruang-duduk",
    category: "Interior",
    file: "/interior/2.webp",
    width: 1440,
    height: 1920,
    title: "Ruang Duduk di Tepi Jendela",
    alt: "Sofa abu-abu dan dua meja bundar di samping jendela bertirai tipis.",
    text: "Sepasang meja bundar mengisi ruang di depan sofa. Warna bantal menggemakan bidang biru dan jingga pada lukisan.",
  },
  {
    id: "meja-makan",
    category: "Interior",
    file: "/interior/3.jpeg",
    width: 1200,
    height: 1600,
    title: "Meja Makan di Sisi Dapur",
    alt: "Meja makan dengan ujung membulat di depan kabinet tinggi dan ubin biru.",
    text: "Meja makan menjorok dari kabinet bawah. Lampu gantung berjajar di atasnya, sejajar dengan garis dapur.",
  },
];
