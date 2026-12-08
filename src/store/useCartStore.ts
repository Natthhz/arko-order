import { create } from "zustand";
import type { MenuItem } from "../lib/mockData";

/** Pilihan kustomisasi dari bottom sheet detail item */
export interface ItemOptions {
  temperature?: string;
  sweetness?: string;
  note?: string;
}

export interface CartItem {
  /**
   * ID baris keranjang. Tanpa opsi = item.id (sama seperti sebelumnya).
   * Dengan opsi = item.id + pilihan, sehingga "Kopi Susu Dingin" dan
   * "Kopi Susu Panas" menjadi dua baris terpisah.
   */
  lineId: string;
  item: MenuItem;
  quantity: number;
  options?: ItemOptions;
}

interface CartState {
  items: CartItem[];
  /** Tambah 1 qty tanpa opsi; jika belum ada di keranjang, item baru dibuat */
  addItem: (item: MenuItem) => void;
  /** Tambah item dari bottom sheet (dengan suhu, level manis, catatan, jumlah) */
  addItemWithOptions: (item: MenuItem, options: ItemOptions, quantity: number) => void;
  /** Kurangi 1 qty; baris otomatis dihapus saat qty mencapai 0. Menerima lineId atau item.id */
  decreaseItem: (id: string) => void;
  /** Hapus baris. Menerima lineId atau item.id */
  removeItem: (id: string) => void;
  clearCart: () => void;
  /** Total qty untuk satu menu (semua variasi opsi dijumlahkan) */
  getQuantity: (id: string) => number;
  getTotalItems: () => number;
  /** Subtotal (belum termasuk biaya layanan) */
  getTotalPrice: () => number;
}

/** Ringkasan pilihan untuk tampilan, contoh: "Dingin, Kurang manis" (catatan terpisah) */
export function formatOptions(options?: ItemOptions): string {
  return [options?.temperature, options?.sweetness].filter(Boolean).join(", ");
}

function makeLineId(itemId: string, options?: ItemOptions): string {
  const t = options?.temperature ?? "";
  const s = options?.sweetness ?? "";
  const n = (options?.note ?? "").trim().toLowerCase();
  if (!t && !s && !n) return itemId;
  return `${itemId}::${t}|${s}|${n}`;
}

/** Cari baris berdasarkan lineId dulu, lalu item.id (agar kode lama tetap jalan) */
function findLineIndex(items: CartItem[], id: string): number {
  const exact = items.findIndex((c) => c.lineId === id);
  return exact !== -1 ? exact : items.findIndex((c) => c.item.id === id);
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],

  addItem: (item) => get().addItemWithOptions(item, {}, 1),

  addItemWithOptions: (item, options, quantity) =>
    set((state) => {
      const hasOptions = !!(options.temperature || options.sweetness || options.note);
      const lineId = makeLineId(item.id, hasOptions ? options : undefined);
      const exists = state.items.some((c) => c.lineId === lineId);
      return {
        items: exists
          ? state.items.map((c) =>
              c.lineId === lineId ? { ...c, quantity: c.quantity + quantity } : c
            )
          : [
              ...state.items,
              { lineId, item, quantity, options: hasOptions ? options : undefined },
            ],
      };
    }),

  decreaseItem: (id) =>
    set((state) => {
      const idx = findLineIndex(state.items, id);
      if (idx === -1) return state;
      return {
        items: state.items
          .map((c, i) => (i === idx ? { ...c, quantity: c.quantity - 1 } : c))
          .filter((c) => c.quantity > 0),
      };
    }),

  removeItem: (id) =>
    set((state) => {
      const idx = findLineIndex(state.items, id);
      return { items: state.items.filter((_, i) => i !== idx) };
    }),

  clearCart: () => set({ items: [] }),

  getQuantity: (id) =>
    get()
      .items.filter((c) => c.lineId === id || c.item.id === id)
      .reduce((sum, c) => sum + c.quantity, 0),

  getTotalItems: () => get().items.reduce((sum, c) => sum + c.quantity, 0),

  getTotalPrice: () =>
    get().items.reduce((sum, c) => sum + c.item.price * c.quantity, 0),
}));