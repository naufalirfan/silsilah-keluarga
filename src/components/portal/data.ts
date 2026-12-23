export interface HaditsItem {
  id: string;
  text: string;
  source: string;
  narrator: string;
  topic: string;
}

export interface GallerySlide {
  id: string;
  src: string;
  title: string;
  location: string;
  focalY: number;
}

export interface StatCardItem {
  id: string;
  icon: string;
  value: string;
  title: string;
  subtitle: string;
}

export interface AgendaItem {
  id: string;
  badge: string;
  title: string;
  dateLabel: string;
  timeLabel: string;
  location: string;
  attendeesCount: number;
  description: string;
}

export type CalendarSystem = "Masehi" | "Hijriah" | "Jawa";

export interface CalendarMeta {
  system: CalendarSystem;
  monthLabel: string;
  fullMonthYear: string;
}

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const ASSET_PREFIX = `${BASE_PATH}/images`;

export const BRAND_ASSETS = {
  logo: `${ASSET_PREFIX}/logo.svg`,
  favicon: `${ASSET_PREFIX}/favicon.svg`,
} as const;

export const HADITS_LIST: HaditsItem[] = [
  {
    id: "hs-1",
    text: "Barang siapa yang ingin dilapangkan rezekinya dan dipanjangkan umurnya, hendaklah ia menyambung tali silaturahmi.",
    source: "HR. Bukhari No. 5986 & Muslim No. 2557",
    narrator: "Anas bin Malik r.a.",
    topic: "Silaturahmi",
  },
  {
    id: "hs-2",
    text: "Pelajarilah garis nasab kalian untuk mengetahui siapa yang harus kalian sambung silaturahminya. Sungguh silaturahmi menumbuhkan kasih sayang dalam keluarga, melapangkan harta, dan memanjangkan usia.",
    source: "HR. Sunan at-Tirmidzi No. 1979 (Shahih)",
    narrator: "Abu Hurairah r.a.",
    topic: "Nasab",
  },
  {
    id: "hs-3",
    text: "Tidak akan masuk surga orang yang memutus tali kekerabatan (silaturahmi).",
    source: "HR. Bukhari No. 5984 & Muslim No. 2556",
    narrator: "Jubair bin Muth'im r.a.",
    topic: "Silaturahmi",
  },
  {
    id: "hs-4",
    text: "Orang yang menyambung silaturahmi bukanlah yang sekadar membalas kebaikan, melainkan orang yang apabila hubungan kerabatnya terputus, ia tetap menyambungnya kembali.",
    source: "HR. Bukhari No. 5991",
    narrator: "Abdullah bin 'Amr r.a.",
    topic: "Silaturahmi",
  },
  {
    id: "hs-5",
    text: "Keridhaan Allah terletak pada keridhaan kedua orang tua, dan kemurkaan Allah terletak pada kemurkaan keduanya.",
    source: "HR. Sunan at-Tirmidzi No. 1899 (Shahih)",
    narrator: "Abdullah bin 'Amr r.a.",
    topic: "Birrul Walidain",
  },
  {
    id: "hs-6",
    text: "Rahim (tali kekerabatan) itu bergantung di 'Arsy dan berkata: Barang siapa menyambungku, Allah akan menyambungnya; dan barang siapa memutusku, Allah akan memutusnya.",
    source: "HR. Bukhari No. 5989 & Muslim No. 2555",
    narrator: "Aisyah r.a.",
    topic: "Silaturahmi",
  },
  {
    id: "hs-7",
    text: "Berbaktilah kepada ibumu, kemudian ibumu, kemudian ibumu, lalu ayahmu, kemudian kerabat yang paling dekat denganmu dan yang terdekat setelahnya.",
    source: "HR. Muslim No. 2548 & Adabul Mufrad No. 3",
    narrator: "Abu Hurairah r.a.",
    topic: "Birrul Walidain",
  },
  {
    id: "hs-8",
    text: "Sesungguhnya kebaktian kepada orang tua yang paling utama adalah seseorang tetap menyambung tali silaturahmi dengan keluarga sahabat baik ayahnya sepeninggal ayahnya.",
    source: "HR. Muslim No. 2552",
    narrator: "Abdullah bin Umar r.a.",
    topic: "Birrul Walidain",
  },
  {
    id: "hs-9",
    text: "Wahai sekalian manusia, sebarkanlah salam, berilah makan, sambunglah tali silaturahmi, dan shalatlah di malam hari saat manusia terlelap, niscaya kalian masuk surga dengan selamat.",
    source: "HR. Sunan at-Tirmidzi No. 2485 (Shahih)",
    narrator: "Abdullah bin Salam r.a.",
    topic: "Silaturahmi",
  },
  {
    id: "hs-10",
    text: "Amalan yang paling dicintai oleh Allah adalah shalat tepat pada waktunya, kemudian berbakti kepada kedua orang tua (birrul walidain).",
    source: "HR. Bukhari No. 5970 & Muslim No. 85",
    narrator: "Abdullah bin Mas'ud r.a.",
    topic: "Birrul Walidain",
  },
  {
    id: "hs-11",
    text: "Beribadahlah kepada Allah dan jangan menyekutukan-Nya dengan sesuatu apa pun, dirikanlah shalat, tunaikanlah zakat, dan sambunglah tali silaturahmi.",
    source: "HR. Bukhari No. 5983 & Adabul Mufrad No. 49",
    narrator: "Abu Ayyub al-Anshari r.a.",
    topic: "Silaturahmi",
  },
  {
    id: "hs-12",
    text: "Janganlah kalian membenci atau mengingkari nasab ayah-ayah kalian; barang siapa mengingkari nasab ayahnya sungguh ia telah berbuat kufur terhadap nikmat.",
    source: "HR. Adabul Mufrad No. 65 & Bukhari No. 6768",
    narrator: "Abu Hurairah r.a.",
    topic: "Nasab",
  },
];

export const GALLERY_SLIDES: GallerySlide[] = [
  {
    id: "slide-1",
    src: `${ASSET_PREFIX}/gallery-1.jpg`,
    title: "Silaturahmi Bulanan Bani Naufal",
    location: "Pendopo Keluarga Besar",
    focalY: 45,
  },
  {
    id: "slide-2",
    src: `${ASSET_PREFIX}/gallery-2.jpg`,
    title: "Halal Bihalal Tahunan",
    location: "Aula Keluarga Bani Naufal",
    focalY: 45,
  },
  {
    id: "slide-3",
    src: `${ASSET_PREFIX}/gallery-3.jpg`,
    title: "Pengajian & Doa Bersama",
    location: "Majelis Dzurriyah Bani Naufal",
    focalY: 50,
  },
  {
    id: "slide-4",
    src: `${ASSET_PREFIX}/gallery-4.jpg`,
    title: "Ziarah & Napak Tilas Leluhur",
    location: "Kompleks Masjid & Pasarean",
    focalY: 50,
  },
  {
    id: "slide-5",
    src: `${ASSET_PREFIX}/gallery-5.jpg`,
    title: "Kenduri & Syukuran Keluarga",
    location: "Kediaman Sesepuh Bani Naufal",
    focalY: 50,
  },
];

export const STAT_CARDS: StatCardItem[] = [
  {
    id: "members",
    icon: "diversity_3",
    value: "74",
    title: "Anggota Keluarga",
    subtitle: "Data aktif langsung dari server",
  },
  {
    id: "generations",
    icon: "account_tree",
    value: "5 Generasi",
    title: "Rantai Nasab Tersambung",
    subtitle: "Meliputi Leluhur s.d. Generasi Terkini",
  },
  {
    id: "branches",
    icon: "lan",
    value: "11 Jalur",
    title: "Jalur Bani / Cabang Trah",
    subtitle: "Sebaran garis keturunan utama Bani Naufal",
  },
  {
    id: "validated",
    icon: "verified_user",
    value: "100%",
    title: "Sanad Tervalidasi",
    subtitle: "Pemantauan Bersama seluruh anggota keluarga",
  },
];

export const CALENDAR_META: Record<CalendarSystem, CalendarMeta> = {
  Masehi: {
    system: "Masehi",
    monthLabel: "Desember",
    fullMonthYear: "Desember 2026",
  },
  Hijriah: {
    system: "Hijriah",
    monthLabel: "Rajab",
    fullMonthYear: "Rajab 1448 H",
  },
  Jawa: {
    system: "Jawa",
    monthLabel: "Rejeb",
    fullMonthYear: "Rejeb 1960 Ja",
  },
};

export const UPCOMING_AGENDA: AgendaItem = {
  id: "ev-bani-naufal-1",
  badge: "Agenda Keluarga",
  title: "Pertemuan Keluarga Besar Bani Naufal",
  dateLabel: "25/12/2026",
  timeLabel: "13.00-Selesai",
  location: "Pendopo Keluarga Besar Bani Naufal, Jawa Timur",
  attendeesCount: 12,
  description:
    "Silaturahmi rutin dan doa bersama keluarga besar Bani Naufal untuk mempererat tali kekerabatan lintas generasi.",
};

export const PASAREAN_CONFIG = {
  eyebrow: "Pasarean & Maqbarah Leluhur",
  title: "Kompleks Pasarean Mbah Naufal",
  description:
    "Tersedia panduan lokasi, titik navigasi Google Maps, serta tata krama ziarah bagi keluarga besar dan kerabat Bani Naufal yang hendak berziarah sewaktu-waktu.",
  location: "Kompleks Pasarean Keluarga Besar Bani Naufal, Jawa Timur",
  mapsUrl: "https://maps.google.com/?q=Jawa+Timur",
} as const;

export const PUBLIC_ADMINS = [
  { name: "Naufal Irfansyah", role: "Super Admin" },
  { name: "Dewan Nasab Bani Naufal", role: "Pengurus Silsilah & Verifikasi" },
] as const;
