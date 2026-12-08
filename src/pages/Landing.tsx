import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";
import { getTableNumber } from "../lib/table";

const STEPS = [
  "Pilih menu dan masukkan ke keranjang",
  "Bayar langsung dengan QRIS",
  "Ambil di counter saat status Siap Diambil",
];

/** Halaman pertama setelah scan QR meja: /?meja=07 */
export default function Landing() {
  const navigate = useNavigate();
  const table = getTableNumber(); // sekaligus menyimpan nomor meja dari URL

  return (
    <div className="flex min-h-screen flex-col px-4 pb-6 pt-6">
      {/* Brand */}
      <header className="flex items-center gap-3">
        <img
          src="/images/logo.png"
          alt="Logo Warkop Arko"
          className="h-10 w-10 rounded-full bg-gray-900 object-cover"
          onError={(e) => {
            e.currentTarget.style.visibility = "hidden";
          }}
        />
        <div className="leading-tight">
          <p className="text-base font-bold tracking-wide text-gray-900">
            ARKO-ORDER
          </p>
          <p className="text-xs text-gray-500">Warkop Arko</p>
        </div>
      </header>

      {/* Hero */}
      <section className="mt-6 rounded-3xl bg-arko-brown/10 p-5">
        <span className="inline-block rounded-full bg-arko-brown px-3 py-1 text-xs font-semibold text-white">
          Meja {table}
        </span>
        <h1 className="mt-4 text-[28px] font-extrabold leading-tight text-gray-900">
          Pesan dari mejamu, tanpa antre.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-gray-500">
          Pilih menu, bayar pakai QRIS, lalu ambil pesananmu di counter.
        </p>
      </section>

      {/* Langkah */}
      <ol className="mt-4 space-y-4 rounded-2xl border border-gray-200 bg-white p-4">
        {STEPS.map((text, i) => (
          <li key={text} className="flex items-center gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-arko-brown text-xs font-bold text-white">
              {i + 1}
            </span>
            <span className="text-sm font-medium leading-snug text-gray-900">
              {text}
            </span>
          </li>
        ))}
      </ol>

      {/* CTA */}
      <div className="mt-auto pt-10">
        <Button fullWidth className="rounded-full" onClick={() => navigate("/menu")}>
          Mulai Pesan
        </Button>
        <p className="mt-3 text-center text-xs leading-snug text-gray-500">
          Kamu memesan untuk Meja {table}. Pesanan diambil sendiri di counter.
        </p>
      </div>
    </div>
  );
}