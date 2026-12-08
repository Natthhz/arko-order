import { useEffect, useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { formatRupiah, SERVICE_FEE } from "../lib/mockData";
import { getTableName } from "../lib/table";
import { useCartStore } from "../store/useCartStore";
import { useOrderStore } from "../store/useOrderStore";

const PAYMENT_WINDOW_SECONDS = 15 * 60;

/** Hitung mundur berbasis waktu akhir (deadline), jadi tidak melenceng saat tab di-background */
function useCountdown(seconds: number) {
  const [deadline] = useState(() => Date.now() + seconds * 1000);
  const [remaining, setRemaining] = useState(seconds);

  useEffect(() => {
    const tick = () =>
      setRemaining(Math.max(0, Math.round((deadline - Date.now()) / 1000)));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [deadline]);

  return remaining;
}

function formatClock(totalSeconds: number) {
  const mm = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const ss = String(totalSeconds % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

export default function Payment() {
  const navigate = useNavigate();
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore((s) => s.getTotalPrice());
  const clearCart = useCartStore((s) => s.clearCart);
  const placeOrder = useOrderStore((s) => s.placeOrder);

  const remaining = useCountdown(PAYMENT_WINDOW_SECONDS);
  const submitted = useRef(false);

  const tableName = getTableName();
  const total = subtotal + SERVICE_FEE;
  const expired = remaining === 0;

  // Tanpa isi keranjang tidak ada yang perlu dibayar
  if (items.length === 0 && !submitted.current) {
    return <Navigate to="/cart" replace />;
  }

  // Simulasi: anggap pembayaran terverifikasi, lalu masukkan pesanan ke store
  // global dengan status "baru" agar langsung muncul di KDS.
  // Nanti diganti pengecekan ke payment gateway.
  const handleCheckStatus = () => {
    submitted.current = true;
    placeOrder({ table: tableName, items, total });
    navigate("/status", { replace: true });
    clearCart();
  };

  return (
    <div className="px-4 pb-44 pt-6">
      {/* Header */}
      <header className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Kembali ke keranjang"
          onClick={() => navigate("/cart")}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-lg text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-arko-brown"
        >
          &lt;
        </button>
        <h1 className="text-xl font-bold text-gray-900">Pembayaran QRIS</h1>
      </header>

      {/* Total */}
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-500">Total pembayaran</p>
        <p className="mt-1 text-4xl font-bold text-gray-900">
          {formatRupiah(total)}
        </p>
      </div>

      {/* QR + timer */}
      <Card className="mt-5 flex flex-col items-center px-4 py-6">
        <div
          className={[
            "rounded-xl bg-white p-2",
            expired ? "opacity-30" : "",
          ].join(" ")}
        >
          <QRCodeSVG
            value={`ARKO-ORDER-DUMMY|${tableName}|${total}`}
            size={208}
            level="M"
            fgColor="#111827"
            bgColor="#FFFFFF"
            title="Kode QRIS contoh"
          />
        </div>
        <p className="mt-3 text-xs text-gray-500">
          Contoh QRIS (dummy) - Warkop Arko
        </p>
        <p
          role="timer"
          className={[
            "mt-4 rounded-full px-4 py-1.5 text-sm font-semibold",
            expired
              ? "bg-red-50 text-red-600"
              : "bg-status-bar-baru/10 text-status-bar-baru",
          ].join(" ")}
        >
          {expired ? "Waktu pembayaran habis" : `Bayar dalam ${formatClock(remaining)}`}
        </p>
      </Card>

      {/* Info status */}
      <div className="mt-4 flex items-start gap-2 rounded-xl bg-status-diproses/10 px-3 py-3 text-xs text-gray-700">
        <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-status-diproses" />
        <p>
          {expired
            ? "Kode QRIS sudah tidak berlaku. Kembali ke keranjang untuk membuat pembayaran baru."
            : "Menunggu pembayaran. Status berubah otomatis setelah terverifikasi."}
        </p>
      </div>

      {/* Aksi */}
      <div className="fixed inset-x-0 bottom-0 z-20 mx-auto w-full max-w-md bg-arko-cream px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3">
        {expired ? (
          <Button fullWidth onClick={() => navigate("/cart")}>
            Kembali ke keranjang
          </Button>
        ) : (
          <>
            <Button fullWidth onClick={handleCheckStatus}>
              Cek Status Pembayaran
            </Button>
            <button
              type="button"
              onClick={() => navigate("/cart")}
              className="mt-2 flex min-h-touch-mobile w-full items-center justify-center text-sm font-semibold text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
            >
              Batalkan Pesanan
            </button>
          </>
        )}
      </div>
    </div>
  );
}