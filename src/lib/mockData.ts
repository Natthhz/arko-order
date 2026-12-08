export type MenuCategory = "Kopi" | "Makanan" | "Camilan";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  /** Harga dalam Rupiah (angka utuh, tanpa titik) */
  price: number;
  category: MenuCategory;
  /** Path relatif ke folder /public */
  image: string;
}

export const menuItems: MenuItem[] = [
  {
    id: "kopi-hitam",
    name: "Kopi Hitam",
    description: "Kopi tubruk khas warkop",
    price: 8000,
    category: "Kopi",
    image: "/images/kopi-hitam.jpg",
  },
  {
    id: "kopi-susu",
    name: "Kopi Susu",
    description: "Kopi dengan susu kental manis",
    price: 12000,
    category: "Kopi",
    image: "/images/kopi-susu.jpg",
  },
  {
    id: "indomie-goreng-telur",
    name: "Indomie Goreng Telur",
    description: "Mie goreng dengan telur mata sapi",
    price: 14000,
    category: "Makanan",
    image: "/images/indomie-goreng-telur.jpg",
  },
  {
    id: "pisang-goreng",
    name: "Pisang Goreng",
    description: "Pisang goreng renyah, 5 potong",
    price: 10000,
    category: "Camilan",
    image: "/images/pisang-goreng.jpg",
  },
];

export const menuCategories: Array<"Semua" | MenuCategory> = [
  "Semua",
  "Kopi",
  "Makanan",
  "Camilan",
];

/** Format angka ke Rupiah, contoh: 22000 -> "Rp 22.000" */
export function formatRupiah(value: number): string {
  return "Rp " + value.toLocaleString("id-ID");
}

/** Nomor meja (nanti diambil dari parameter QR) */
export const TABLE_NAME = "Meja 07";

/** Biaya layanan per pesanan */
export const SERVICE_FEE = 0;

// ---------------------------------------------------------------------------
// Data dummy KDS (layar dapur)
// ---------------------------------------------------------------------------

export type KdsStatus = "baru" | "diproses" | "siap" | "selesai";

export interface KdsOrderItem {
  quantity: number;
  name: string;
  /** Harga satuan; hanya ada pada pesanan yang dibuat pelanggan */
  price?: number;
}

export interface KdsOrder {
  /** Contoh: "#A-024" */
  id: string;
  table: string;
  items: KdsOrderItem[];
  total: number;
  status: KdsStatus;
  /** Waktu pesanan masuk (timestamp ms) */
  createdAt: number;
  /** Waktu pesanan ditandai siap (timestamp ms) */
  readyAt?: number;
}

const minutesAgo = (m: number) => Date.now() - m * 60_000;

export const kdsOrders: KdsOrder[] = [
  // Baru Masuk
  {
    id: "#A-025",
    table: "Meja 03",
    items: [
      { quantity: 1, name: "Kopi Hitam" },
      { quantity: 1, name: "Roti Bakar" },
    ],
    total: 20000,
    status: "baru",
    createdAt: minutesAgo(1),
  },
  {
    id: "#A-026",
    table: "Meja 11",
    items: [
      { quantity: 2, name: "Kopi Susu" },
      { quantity: 1, name: "Roti Bakar" },
    ],
    total: 36000,
    status: "baru",
    createdAt: minutesAgo(0),
  },
  // Diproses
  {
    id: "#A-023",
    table: "Meja 05",
    items: [
      { quantity: 2, name: "Indomie Goreng Telur" },
      { quantity: 1, name: "Es Teh" },
    ],
    total: 34000,
    status: "diproses",
    createdAt: minutesAgo(7),
  },
  {
    id: "#A-024",
    table: "Meja 07",
    items: [
      { quantity: 1, name: "Kopi Susu (Dingin)" },
      { quantity: 1, name: "Pisang Goreng" },
    ],
    total: 22000,
    status: "diproses",
    createdAt: minutesAgo(4),
  },
  // Siap Diambil
  {
    id: "#A-022",
    table: "Meja 02",
    items: [{ quantity: 1, name: "Kopi Hitam" }],
    total: 8000,
    status: "siap",
    createdAt: minutesAgo(9),
    readyAt: minutesAgo(2),
  },
  // Riwayat (sudah diambil)
  {
    id: "#A-021",
    table: "Meja 04",
    items: [
      { quantity: 2, name: "Kopi Susu" },
      { quantity: 1, name: "Roti Bakar" },
    ],
    total: 36000,
    status: "selesai",
    createdAt: minutesAgo(27),
    readyAt: minutesAgo(21),
  },
  {
    id: "#A-020",
    table: "Meja 09",
    items: [
      { quantity: 1, name: "Indomie Goreng Telur" },
      { quantity: 1, name: "Es Teh" },
    ],
    total: 20000,
    status: "selesai",
    createdAt: minutesAgo(34),
    readyAt: minutesAgo(27),
  },
  {
    id: "#A-019",
    table: "Meja 01",
    items: [{ quantity: 3, name: "Kopi Hitam" }],
    total: 24000,
    status: "selesai",
    createdAt: minutesAgo(51),
    readyAt: minutesAgo(46),
  },
  {
    id: "#A-018",
    table: "Meja 06",
    items: [
      { quantity: 1, name: "Pisang Goreng" },
      { quantity: 1, name: "Kopi Susu" },
    ],
    total: 22000,
    status: "selesai",
    createdAt: minutesAgo(62),
    readyAt: minutesAgo(55),
  },
  {
    id: "#A-017",
    table: "Meja 08",
    items: [
      { quantity: 2, name: "Es Teh" },
      { quantity: 1, name: "Roti Bakar" },
    ],
    total: 24000,
    status: "selesai",
    createdAt: minutesAgo(80),
    readyAt: minutesAgo(73),
  },
  {
    id: "#A-016",
    table: "Meja 03",
    items: [{ quantity: 1, name: "Kopi Hitam" }],
    total: 8000,
    status: "selesai",
    createdAt: minutesAgo(97),
    readyAt: minutesAgo(93),
  },
];