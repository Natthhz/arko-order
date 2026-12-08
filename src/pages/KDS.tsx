import { useEffect, useState } from "react";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import TicketCard from "../components/kds/TicketCard";
import { formatRupiah } from "../lib/mockData";
import type { KdsOrder, KdsStatus } from "../lib/mockData";
import { ORDER_STORAGE_KEY, useOrderStore } from "../store/useOrderStore";

type View = "antrean" | "riwayat";
type BoardStatus = "baru" | "diproses" | "siap";

const COLUMNS: { status: BoardStatus; title: string }[] = [
  { status: "baru", title: "Baru Masuk" },
  { status: "diproses", title: "Diproses" },
  { status: "siap", title: "Siap Diambil" },
];

const NEXT_STATUS: Record<BoardStatus, KdsStatus> = {
  baru: "diproses",
  diproses: "siap",
  siap: "selesai",
};

function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}

const formatTime = (ts: number) =>
  new Date(ts).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

function Logo() {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-arko-brown text-xl font-bold text-white">
        A
      </span>
    );
  }
  return (
    <img
      src="/images/logo.png"
      alt=""
      onError={() => setFailed(true)}
      className="h-12 w-12 rounded-full object-cover"
    />
  );
}

/* ----------------------------- Antrean ----------------------------- */

function QueueBoard({
  orders,
  now,
  onAdvance,
}: {
  orders: KdsOrder[];
  now: number;
  onAdvance: (id: string) => void;
}) {
  return (
    <main className="flex min-h-0 flex-1 flex-col px-6 pb-6 pt-4">
      <p className="text-sm text-gray-500">
        Urutan tiket: yang masuk lebih dulu berada di paling atas (FIFO). Ketuk
        tombol besar untuk mengubah status.
      </p>

      <div className="mt-3 grid min-h-0 flex-1 grid-cols-3 gap-4">
        {COLUMNS.map(({ status, title }) => {
          const tickets = orders
            .filter((o) => o.status === status)
            .sort(
              (a, b) =>
                (status === "siap" ? (a.readyAt ?? a.createdAt) : a.createdAt) -
                (status === "siap" ? (b.readyAt ?? b.createdAt) : b.createdAt)
            );

          return (
            <section key={status} className="flex min-h-0 flex-col" aria-label={title}>
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
                <Badge status={status} size="lg">
                  {tickets.length}
                </Badge>
              </div>

              <div className="-mx-1 flex-1 space-y-4 overflow-y-auto px-1 pb-2">
                {tickets.map((order) => (
                  <TicketCard
                    key={order.id}
                    order={order}
                    now={now}
                    onAdvance={onAdvance}
                  />
                ))}
                {tickets.length === 0 && (
                  <p className="pt-6 text-center text-lg text-gray-400">
                    Belum ada tiket.
                  </p>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}

/* ----------------------------- Riwayat ----------------------------- */

function HistoryView({ orders, now }: { orders: KdsOrder[]; now: number }) {
  const done = orders
    .filter((o) => o.status === "selesai")
    .sort((a, b) => b.createdAt - a.createdAt);

  const totalQris = done.reduce((sum, o) => sum + o.total, 0);
  const withDuration = done.filter((o) => o.readyAt);
  const avgMinutes = withDuration.length
    ? Math.round(
        withDuration.reduce((sum, o) => sum + (o.readyAt! - o.createdAt), 0) /
          withDuration.length /
          60_000
      )
    : null;

  const today = new Date(now).toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const stats = [
    { label: "Pesanan selesai hari ini", value: String(done.length) },
    { label: "Total transaksi QRIS", value: formatRupiah(totalQris) },
    {
      label: "Rata-rata waktu siap",
      value: avgMinutes === null ? "-" : `${avgMinutes} mnt`,
    },
  ];

  return (
    <main className="min-h-0 flex-1 overflow-y-auto px-6 pb-6 pt-4">
      <div className="flex items-baseline justify-between">
        <h2 className="text-2xl font-bold text-gray-900">
          Riwayat Pesanan Hari Ini
        </h2>
        <p className="text-sm text-gray-500">{today}</p>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-4">
            <p className="text-sm text-gray-500">{s.label}</p>
            <p className="mt-1 text-3xl font-bold text-gray-900">{s.value}</p>
          </Card>
        ))}
      </div>

      <Card className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-base">
          <thead className="text-sm text-gray-500">
            <tr className="border-b border-gray-100">
              {["No Pesanan", "Jam", "Meja", "Menu", "Metode", "Total", "Status"].map(
                (h) => (
                  <th key={h} scope="col" className="px-4 py-3 font-medium">
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {done.map((o) => (
              <tr key={o.id} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-3 font-bold">{o.id}</td>
                <td className="px-4 py-3">{formatTime(o.createdAt)}</td>
                <td className="px-4 py-3">{o.table.replace("Meja ", "")}</td>
                <td className="px-4 py-3">
                  {o.items.map((i) => `${i.quantity}x ${i.name}`).join(", ")}
                </td>
                <td className="px-4 py-3">QRIS</td>
                <td className="px-4 py-3">{formatRupiah(o.total)}</td>
                <td className="px-4 py-3">
                  <Badge status="siap">Selesai</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {done.length === 0 && (
          <p className="py-8 text-center text-gray-400">
            Belum ada pesanan selesai.
          </p>
        )}
      </Card>
      <p className="mt-3 text-xs text-gray-500">
        Riwayat hanya untuk pemantauan operasional harian.
      </p>
    </main>
  );
}

/* ------------------------------- Page ------------------------------- */

export default function KDS() {
  const [view, setView] = useState<View>("antrean");
  // Semua pesanan dibaca dari store global; pesanan baru dari pelanggan
  // otomatis muncul di kolom "Baru Masuk".
  const orders = useOrderStore((s) => s.orders);
  const updateStatus = useOrderStore((s) => s.updateStatus);
  const now = useNow();

  // baru -> diproses -> siap -> selesai (diambil)
  const advance = (id: string) => {
    const order = orders.find((o) => o.id === id);
    if (!order || order.status === "selesai") return;
    updateStatus(id, NEXT_STATUS[order.status]);
  };

  return (
    <div className="flex h-screen flex-col bg-arko-cream text-gray-900">
      {/* Header */}
      <header className="flex items-center justify-between gap-6 border-b border-gray-200 bg-white px-6 py-3">
        <div className="flex items-center gap-3">
          <Logo />
          <div>
            <p className="text-xl font-bold leading-tight">ARKO-ORDER</p>
            <p className="text-sm text-gray-500">Layar Dapur - Warkop Arko</p>
          </div>
        </div>

        <nav aria-label="Tampilan KDS" className="flex gap-2">
          <Button
            variant={view === "antrean" ? "primary" : "outline"}
            aria-pressed={view === "antrean"}
            onClick={() => setView("antrean")}
          >
            Antrean Pesanan
          </Button>
          <Button
            variant={view === "riwayat" ? "primary" : "outline"}
            aria-pressed={view === "riwayat"}
            onClick={() => setView("riwayat")}
          >
            Riwayat Hari Ini
          </Button>
        </nav>

        <div className="flex items-center gap-5">
          {import.meta.env.DEV && (
            <button
              type="button"
              onClick={() => {
                localStorage.removeItem(ORDER_STORAGE_KEY);
                window.location.reload();
              }}
              className="text-xs text-gray-400 underline"
            >
              [Dev] Reset data
            </button>
          )}
          <span className="inline-flex items-center gap-2 rounded-full bg-status-siap/10 px-3 py-1 text-sm font-semibold text-status-siap">
            <span className="h-2.5 w-2.5 rounded-full bg-status-siap" />
            Terhubung
          </span>
          <time className="text-3xl font-bold tabular-nums">{formatTime(now)}</time>
        </div>
      </header>

      {view === "antrean" ? (
        <QueueBoard orders={orders} now={now} onAdvance={advance} />
      ) : (
        <HistoryView orders={orders} now={now} />
      )}
    </div>
  );
}