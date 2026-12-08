import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { formatRupiah, SERVICE_FEE } from "../lib/mockData";
import { getTableName } from "../lib/table";
import { formatOptions, useCartStore } from "../store/useCartStore";

function QtyButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 bg-white text-lg font-semibold text-arko-brown transition-colors hover:bg-arko-brown/5 active:bg-arko-brown/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-arko-brown"
    >
      {children}
    </button>
  );
}

export default function Cart() {
  const navigate = useNavigate();
  const items = useCartStore((s) => s.items);
  const addItemWithOptions = useCartStore((s) => s.addItemWithOptions);
  const decreaseItem = useCartStore((s) => s.decreaseItem);
  const subtotal = useCartStore((s) => s.getTotalPrice());

  const total = subtotal + SERVICE_FEE;

  return (
    <div className="px-4 pb-32 pt-6">
      {/* Header */}
      <header className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Kembali ke menu"
          onClick={() => navigate("/menu")}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-lg text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-arko-brown"
        >
          &lt;
        </button>
        <h1 className="flex-1 text-xl font-bold text-gray-900">Keranjang</h1>
        <span className="rounded-full bg-arko-brown/10 px-3 py-1 text-sm font-semibold text-arko-brown">
          {getTableName()}
        </span>
      </header>

      {items.length === 0 ? (
        <div className="mt-16 text-center">
          <p className="text-base font-semibold text-gray-900">
            Keranjangmu masih kosong
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Pilih menu dulu, lalu kembali ke sini untuk membayar.
          </p>
          <Button className="mt-6" onClick={() => navigate("/menu")}>
            Lihat menu
          </Button>
        </div>
      ) : (
        <>
          {/* Daftar item */}
          <Card className="mt-4 divide-y divide-gray-100 px-4">
            {items.map(({ lineId, item, quantity, options }) => {
              const optionText = formatOptions(options);
              return (
                <div key={lineId} className="flex items-center gap-3 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-gray-900">
                      {item.name}
                    </p>
                    {optionText && (
                      <p className="text-xs text-gray-600">{optionText}</p>
                    )}
                    {options?.note && (
                      <p className="line-clamp-2 text-xs italic text-gray-500">
                        Catatan: {options.note}
                      </p>
                    )}
                    <p className="mt-0.5 text-xs text-gray-500">
                      {formatRupiah(item.price)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <QtyButton
                      label={`Kurangi ${item.name}`}
                      onClick={() => decreaseItem(lineId)}
                    >
                      −
                    </QtyButton>
                    <span
                      className="w-6 text-center text-sm font-semibold"
                      aria-live="polite"
                    >
                      {quantity}
                    </span>
                    <QtyButton
                      label={`Tambah ${item.name}`}
                      onClick={() => addItemWithOptions(item, options ?? {}, 1)}
                    >
                      +
                    </QtyButton>
                  </div>
                </div>
              );
            })}
          </Card>

          {/* Ringkasan */}
          <Card className="mt-4 space-y-2 p-4 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>{formatRupiah(subtotal)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Biaya layanan</span>
              <span>{formatRupiah(SERVICE_FEE)}</span>
            </div>
            <div className="flex justify-between border-t border-gray-100 pt-3 text-base font-bold">
              <span>Total</span>
              <span className="text-arko-brown">{formatRupiah(total)}</span>
            </div>
          </Card>

          {/* Tombol bayar */}
          <div className="fixed inset-x-0 bottom-0 z-20 mx-auto w-full max-w-md bg-arko-cream px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3">
            <Button fullWidth onClick={() => navigate("/payment")}>
              Bayar dengan QRIS - {formatRupiah(total)}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}