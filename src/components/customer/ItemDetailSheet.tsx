import { useEffect, useState } from "react";
import Button from "../ui/Button";
import { formatRupiah } from "../../lib/mockData";
import type { MenuItem } from "../../lib/mockData";
import type { ItemOptions } from "../../store/useCartStore";

interface ItemDetailSheetProps {
  item: MenuItem | null;
  open: boolean;
  onClose: () => void;
  onAdd: (item: MenuItem, options: ItemOptions, quantity: number) => void;
  /** Kosongkan array untuk menyembunyikan bagian pilihan tersebut */
  temperatures?: string[];
  sweetnessLevels?: string[];
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Button
      size="sm"
      variant={active ? "primary" : "outline"}
      aria-pressed={active}
      onClick={onClick}
      className="px-5"
    >
      {children}
    </Button>
  );
}

export default function ItemDetailSheet({
  item,
  open,
  onClose,
  onAdd,
  temperatures = [],
  sweetnessLevels = [],
}: ItemDetailSheetProps) {
  const [temperature, setTemperature] = useState<string | undefined>();
  const [sweetness, setSweetness] = useState<string | undefined>();
  const [note, setNote] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [imgFailed, setImgFailed] = useState(false);

  // Reset form setiap sheet dibuka. Default suhu = pilihan kedua (Dingin).
  useEffect(() => {
    if (!open) return;
    setTemperature(temperatures[1] ?? temperatures[0]);
    setSweetness(sweetnessLevels[0]);
    setNote("");
    setQuantity(1);
    setImgFailed(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, item?.id]);

  // Esc untuk menutup + kunci scroll halaman di belakang
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!item) return null;

  const handleAdd = () => {
    onAdd(item, { temperature, sweetness, note: note.trim() || undefined }, quantity);
    onClose();
  };

  return (
    <div
      className={"fixed inset-0 z-50 " + (open ? "" : "pointer-events-none")}
      aria-hidden={!open}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={
          "absolute inset-0 bg-black/50 transition-opacity duration-300 " +
          (open ? "opacity-100" : "opacity-0")
        }
      />

      {/* Sheet */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Detail ${item.name}`}
        className={
          "absolute inset-x-0 bottom-0 mx-auto max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white px-4 pb-5 pt-3 shadow-2xl transition-transform duration-300 ease-out " +
          (open ? "translate-y-0" : "translate-y-full")
        }
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-gray-200" />

        <div className="flex h-40 w-full items-center justify-center overflow-hidden rounded-2xl bg-arko-brown/10">
          {imgFailed ? (
            <span className="text-5xl font-bold text-arko-brown">
              {item.name.charAt(0)}
            </span>
          ) : (
            <img
              src={item.image}
              alt={item.name}
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          )}
        </div>

        <div className="mt-4 flex items-baseline justify-between gap-3">
          <h2 className="text-xl font-extrabold text-gray-900">{item.name}</h2>
          <span className="text-base font-bold text-arko-brown">
            {formatRupiah(item.price)}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-gray-500">
          {item.description}
        </p>

        {temperatures.length > 0 && (
          <section className="mt-5">
            <h3 className="mb-2 text-sm font-semibold text-gray-900">Suhu</h3>
            <div className="flex flex-wrap gap-2">
              {temperatures.map((t) => (
                <Chip key={t} active={t === temperature} onClick={() => setTemperature(t)}>
                  {t}
                </Chip>
              ))}
            </div>
          </section>
        )}

        {sweetnessLevels.length > 0 && (
          <section className="mt-4">
            <h3 className="mb-2 text-sm font-semibold text-gray-900">Level manis</h3>
            <div className="flex flex-wrap gap-2">
              {sweetnessLevels.map((s) => (
                <Chip key={s} active={s === sweetness} onClick={() => setSweetness(s)}>
                  {s}
                </Chip>
              ))}
            </div>
          </section>
        )}

        <section className="mt-4">
          <label htmlFor="item-note" className="mb-2 block text-sm font-semibold text-gray-900">
            Catatan untuk dapur
          </label>
          <input
            id="item-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={120}
            placeholder="Contoh: es batu dipisah"
            className="h-12 w-full rounded-xl border border-gray-200 bg-arko-cream px-4 text-sm text-gray-900 placeholder:text-gray-400 focus:border-arko-brown focus:outline-none focus:ring-2 focus:ring-arko-brown/30"
          />
        </section>

        {/* Jumlah + tombol tambah */}
        <div className="mt-5 flex items-center gap-3">
          <div className="flex h-12 items-center rounded-xl border border-gray-200 bg-white">
            <button
              type="button"
              aria-label="Kurangi jumlah"
              disabled={quantity <= 1}
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="h-full w-10 text-lg font-semibold text-gray-900 disabled:opacity-30"
            >
              −
            </button>
            <span className="w-6 text-center text-sm font-semibold text-gray-900">
              {quantity}
            </span>
            <button
              type="button"
              aria-label="Tambah jumlah"
              onClick={() => setQuantity((q) => Math.min(99, q + 1))}
              className="h-full w-10 text-lg font-semibold text-arko-brown"
            >
              +
            </button>
          </div>

          <Button className="flex-1" onClick={handleAdd}>
            Tambah · {formatRupiah(item.price * quantity)}
          </Button>
        </div>
      </div>
    </div>
  );
}