import Badge from "../ui/Badge";
import Button from "../ui/Button";
import type { KdsOrder, KdsStatus } from "../../lib/mockData";

type TicketStatus = Exclude<KdsStatus, "selesai">;

// Class ditulis lengkap agar terdeteksi Tailwind
const CONFIG: Record<TicketStatus, { border: string; action: string }> = {
  baru: { border: "border-status-bar-baru", action: "Mulai Proses" },
  diproses: { border: "border-status-diproses", action: "Tandai Siap Diambil" },
  siap: { border: "border-status-siap", action: "Sudah Diambil" },
};

interface TicketCardProps {
  order: KdsOrder;
  /** Waktu sekarang (ms), dikirim dari KDS agar semua timer diperbarui bersamaan */
  now: number;
  onAdvance: (id: string) => void;
}

export default function TicketCard({ order, now, onAdvance }: TicketCardProps) {
  if (order.status === "selesai") return null;

  const status = order.status;
  const { border, action } = CONFIG[status];

  // Kolom Siap menghitung sejak pesanan siap; kolom lain sejak pesanan masuk
  const since = status === "siap" ? (order.readyAt ?? order.createdAt) : order.createdAt;
  const minutes = Math.max(0, Math.floor((now - since) / 60_000));
  const timerLabel = status === "siap" ? `Siap ${minutes} mnt` : `${minutes} mnt`;

  return (
    <article
      aria-label={`Pesanan ${order.id}, ${order.table}`}
      className={`rounded-2xl border-2 bg-white p-4 ${border}`}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-4xl font-bold leading-none text-gray-900">
          {order.id}
        </h3>
        <Badge status={status} size="lg" className="shrink-0">
          {timerLabel}
        </Badge>
      </div>

      <div className="mt-3">
        <Badge status="meja" size="lg">
          {order.table}
        </Badge>
      </div>

      <ul className="mt-4 space-y-1 border-t border-gray-100 pt-4 text-2xl font-medium text-gray-900">
        {order.items.map((item) => (
          <li key={item.name}>
            <span className="font-bold">{item.quantity}x</span> {item.name}
          </li>
        ))}
      </ul>

      <Button
        variant={status}
        size="tablet"
        fullWidth
        className="mt-5"
        onClick={() => onAdvance(order.id)}
      >
        {action}
      </Button>
    </article>
  );
}