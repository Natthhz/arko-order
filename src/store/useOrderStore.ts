import { create } from "zustand";
import { persist } from "zustand/middleware";
import { kdsOrders } from "../lib/mockData";
import type { KdsOrder, KdsStatus } from "../lib/mockData";
import { formatOptions } from "./useCartStore";
import type { CartItem } from "./useCartStore";

/** Satu bentuk data pesanan yang dipakai pelanggan DAN dapur (KDS) */
export type Order = KdsOrder;
/** "baru" | "diproses" | "siap" | "selesai" (sudah diambil) */
export type OrderStatusCode = KdsStatus;

interface PlaceOrderInput {
  table: string;
  items: CartItem[];
  total: number;
}

interface OrderState {
  /** Semua pesanan hari ini (data dummy + pesanan pelanggan) */
  orders: Order[];
  /** ID pesanan milik pelanggan di perangkat ini, untuk halaman status */
  myOrderId: string | null;
  lastNumber: number;
  /** Dipanggil Payment: buat pesanan baru berstatus "baru" */
  placeOrder: (input: PlaceOrderInput) => Order;
  /** Dipanggil KDS: ubah status pesanan */
  updateStatus: (id: string, status: OrderStatusCode) => void;
  /** Dipanggil OrderStatus ("Pesan Lagi"): lepas pesanan dari perangkat ini */
  clearMyOrder: () => void;
}

export const ORDER_STORAGE_KEY = "arko-order-orders";

const orderNumber = (id: string) => Number(id.replace("#A-", ""));
const formatOrderId = (n: number) => `#A-${String(n).padStart(3, "0")}`;

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      // Data dummy KDS dipakai sebagai isi awal agar papan langsung terisi
      orders: kdsOrders,
      myOrderId: null,
      lastNumber: Math.max(...kdsOrders.map((o) => orderNumber(o.id))),

      placeOrder: ({ table, items, total }) => {
        const next = get().lastNumber + 1;
        const order: Order = {
          id: formatOrderId(next),
          table,
          // Pilihan suhu/manis digabung ke nama (format sama dengan data dummy:
          // "Kopi Susu (Dingin, Kurang manis)"); catatan disimpan terpisah.
          items: items.map(({ item, quantity, options }) => {
            const optionText = formatOptions(options);
            return {
              name: optionText ? `${item.name} (${optionText})` : item.name,
              quantity,
              price: item.price,
              note: options?.note,
            };
          }),
          total,
          status: "baru",
          createdAt: Date.now(),
        };
        set((state) => ({
          orders: [...state.orders, order],
          myOrderId: order.id,
          lastNumber: next,
        }));
        return order;
      },

      updateStatus: (id, status) =>
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === id
              ? {
                  ...o,
                  status,
                  readyAt: status === "siap" ? Date.now() : o.readyAt,
                }
              : o
          ),
        })),

      clearMyOrder: () => set({ myOrderId: null }),
    }),
    {
      name: ORDER_STORAGE_KEY,
      partialize: (state) => ({
        orders: state.orders,
        myOrderId: state.myOrderId,
        lastNumber: state.lastNumber,
      }),
    }
  )
);

// Sinkronisasi antar tab: perubahan di satu tab (mis. KDS) langsung dibaca
// tab lain (mis. halaman status pelanggan) di browser yang sama.
// Untuk beda perangkat sungguhan dibutuhkan backend (lihat catatan Tahap 5).
if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key === ORDER_STORAGE_KEY) void useOrderStore.persist.rehydrate();
  });
}