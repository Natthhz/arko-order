import { Navigate, useNavigate } from "react-router-dom";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Stepper, { CheckIcon } from "../components/customer/Stepper";
import type { StepperStep } from "../components/customer/Stepper";
import { formatRupiah } from "../lib/mockData";
import { useOrderStore } from "../store/useOrderStore";

function formatTime(timestamp: number) {
  return new Date(timestamp).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function OrderStatus() {
  const navigate = useNavigate();

  // Selector ini berlangganan ke store: setiap KDS mengubah status pesanan,
  // `order` berganti objek dan halaman ini otomatis render ulang.
  // Tidak perlu useEffect atau polling.
  const order = useOrderStore((s) => s.orders.find((o) => o.id === s.myOrderId));
  const clearMyOrder = useOrderStore((s) => s.clearMyOrder);

  if (!order) return <Navigate to="/" replace />;

  const cooking = order.status === "diproses";
  // "selesai" = sudah diambil; tampilannya tetap sebagai pesanan siap
  const ready = order.status === "siap" || order.status === "selesai";

  const steps: StepperStep[] = [
    {
      title: "Pesanan diterima",
      description: `${formatTime(order.createdAt)} - pembayaran QRIS terverifikasi`,
      state: "done",
    },
    {
      title: ready ? "Selesai diproses" : "Sedang diproses",
      description: ready
        ? "Dapur sudah selesai menyiapkan pesananmu"
        : cooking
          ? "Dapur sedang menyiapkan pesananmu"
          : "Menunggu dapur memulai pesananmu",
      state: ready ? "done" : cooking ? "active" : "pending",
    },
    {
      title: "Siap diambil",
      description: ready
        ? "Ambil pesananmu di counter"
        : "Kamu diberi tahu di layar ini",
      state: ready ? "done" : "pending",
    },
  ];

  const handleOrderAgain = () => {
    navigate("/", { replace: true });
    clearMyOrder();
  };

  return (
    <div className="px-4 pb-28 pt-6">
      {/* Header */}
      <header className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Kembali ke menu"
          onClick={() => navigate("/")}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-lg text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-arko-brown"
        >
          &lt;
        </button>
        <h1 className="text-xl font-bold text-gray-900">Status Pesanan</h1>
      </header>

      {/* Ringkasan pesanan / banner siap */}
      {ready ? (
        <div
          role="status"
          className="mt-4 rounded-2xl bg-status-siap/10 px-4 py-6 text-center"
        >
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-status-siap text-white">
            <CheckIcon className="h-7 w-7" />
          </span>
          <h2 className="mt-3 text-xl font-bold text-gray-900">
            Pesanan siap diambil!
          </h2>
          <p className="mt-1 text-sm font-semibold text-status-siap">
            {order.id} - {order.table}
          </p>
          <p className="mt-2 text-xs text-gray-600">
            Ambil pesananmu di counter dan tunjukkan nomor pesanan ini ke
            karyawan.
          </p>
        </div>
      ) : (
        <Card className="mt-4 p-4">
          <div className="flex items-center justify-between">
            <p className="text-2xl font-bold text-gray-900">{order.id}</p>
            <Badge status={cooking ? "diproses" : "baru"}>
              {cooking ? "Diproses" : "Diterima"}
            </Badge>
          </div>
          <p className="mt-1 text-sm text-gray-500">
            {order.table} - Dibayar via QRIS
          </p>
        </Card>
      )}

      {/* Stepper: mengikuti status dari KDS */}
      <Card className="mt-4 p-4" aria-live="polite">
        <Stepper steps={steps} />
      </Card>

      {!ready && (
        <p className="mt-4 rounded-xl bg-status-diproses/10 px-3 py-3 text-xs text-gray-700">
          Estimasi siap sekitar 5-7 menit.
        </p>
      )}

      {/* Detail pesanan */}
      <Card className="mt-4 p-4 text-sm">
        <h2 className="mb-3 font-semibold text-gray-900">Detail pesanan</h2>
        <dl className="mb-3 space-y-1 text-gray-600">
          <div className="flex justify-between">
            <dt>No. pesanan</dt>
            <dd className="font-semibold text-gray-900">{order.id}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Meja</dt>
            <dd className="font-semibold text-gray-900">{order.table}</dd>
          </div>
        </dl>
        <ul className="space-y-1 border-t border-gray-100 pt-3 text-gray-600">
          {order.items.map((item) => (
            <li key={item.name} className="flex justify-between">
              <span>
                {item.quantity}x {item.name}
              </span>
              {item.price !== undefined && (
                <span>{formatRupiah(item.price * item.quantity)}</span>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-3 flex justify-between border-t border-gray-100 pt-3 text-base font-bold">
          <span>Total</span>
          <span className="text-arko-brown">{formatRupiah(order.total)}</span>
        </div>
      </Card>

      {/* Footer */}
      {ready ? (
        <div className="fixed inset-x-0 bottom-0 z-20 mx-auto w-full max-w-md bg-arko-cream px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3">
          <Button fullWidth onClick={handleOrderAgain}>
            Pesan Lagi
          </Button>
        </div>
      ) : (
        <p className="mt-6 text-center text-xs text-gray-400">
          Halaman diperbarui otomatis, tidak perlu dimuat ulang.
        </p>
      )}
    </div>
  );
}