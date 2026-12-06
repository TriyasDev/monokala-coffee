export type EventCategory = "monobar" | "run" | "workshop" | "monotalk";

export type EventItem = {
  id: string;
  title: string;
  category: EventCategory;
  startsAt: string; // ISO dengan zona waktu WIB
  venue: string;
  price: number; // 0 = gratis
  perks?: string;
  seatsLeft?: number;
  description: string;
};

export const eventCategoryLabels: Record<EventCategory, string> = {
  monobar: "Monobar",
  run: "Run & Chill",
  workshop: "Class & Workshop",
  monotalk: "Monotalk",
};

export const events: EventItem[] = [
  {
    id: "monobar-persib-persija",
    title: "Monobar: Persib vs Persija",
    category: "monobar",
    startsAt: "2026-05-23T18:30:00+07:00",
    venue: "Ruang Utama Monokala",
    price: 35000,
    perks: "Termasuk Es Kopi Susu",
    seatsLeft: 12,
    description: "Nonton bareng laga klasik Liga Indonesia di layar proyektor penuh dengan tata suara menggelegar.",
  },
  {
    id: "sunday-run-chill",
    title: "Sunday Run & Chill 5K",
    category: "run",
    startsAt: "2026-05-24T06:00:00+07:00",
    venue: "Start & Finish: Monokala",
    price: 0,
    perks: "Titip barang gratis di kasir",
    seatsLeft: 18,
    description: "Lari santai rute 5K dengan pacer ramah pemula, lanjut ngopi bareng di halaman kafe.",
  },
  {
    id: "color-expert-class",
    title: "Color Expert Class",
    category: "workshop",
    startsAt: "2026-05-30T14:00:00+07:00",
    venue: "Meja Panjang Lantai 2",
    price: 145000,
    perks: "Gratis 1 minuman & snack",
    seatsLeft: 6,
    description: "Workshop interaktif analisis warna kulit dan panduan memilih busana bersama Color Stylist.",
  },
  {
    id: "monotalk-5-karier",
    title: "Monotalk #5: Kerja Santai Tapi Jalan Terus",
    category: "monotalk",
    startsAt: "2026-06-05T19:30:00+07:00",
    venue: "Area Indoor Monokala",
    price: 0,
    perks: "Cukup pesan 1 menu apa saja",
    seatsLeft: 15,
    description: "Bincang santai #Inikatamereka tentang membangun karier berkelanjutan tanpa burnout.",
  },
  {
    id: "monobar-spanyol-argentina",
    title: "Monobar: Spanyol vs Argentina",
    category: "monobar",
    startsAt: "2026-06-14T01:00:00+07:00",
    venue: "Ruang Utama Monokala",
    price: 40000,
    perks: "Termasuk kopi & snack",
    seatsLeft: 20,
    description: "Big match dini hari! Dapur tetap buka dengan Tahu Lada Garam dan kopi penyegar mata.",
  },
  {
    id: "monotalk-4-suporter-kota",
    title: "Monotalk #4: Cerita Suporter Kota",
    category: "monotalk",
    startsAt: "2026-04-18T00:00:00+07:00", // jam asli belum diketahui
    venue: "Monokala Coffee",
    price: 0,
    description: "Diikuti lebih dari 45 peserta yang berbagi kisah membangun budaya nobar yang aman dan hangat.",
  },
  {
    id: "sunday-run-vol-11",
    title: "Sunday Run & Chill Vol. 11",
    category: "run",
    startsAt: "2026-04-12T00:00:00+07:00", // jam asli belum diketahui
    venue: "Monokala Coffee",
    price: 0,
    description: "Lebih dari 60 pelari hadir meramaikan rute pagi dan sarapan pisang wijen bersama.",
  },
];