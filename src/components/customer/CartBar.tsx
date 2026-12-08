import { useNavigate } from "react-router-dom";
import { useCartStore } from "../../store/useCartStore";
import { formatRupiah } from "../../lib/mockData";

export default function CartBar() {
  const navigate = useNavigate();
  const totalItems = useCartStore((s) => s.getTotalItems());
  const totalPrice = useCartStore((s) => s.getTotalPrice());

  if (totalItems === 0) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-20 mx-auto w-full max-w-md px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2">
      <button
        type="button"
        onClick={() => navigate("/cart")}
        className="flex min-h-touch-mobile w-full items-center justify-between rounded-2xl bg-arko-brown px-5 py-3 text-white shadow-lg transition-colors hover:bg-arko-brown/90 active:bg-arko-brown/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-arko-brown focus-visible:ring-offset-2"
      >
        <span className="text-left">
          <span className="block text-xs text-white/80">{totalItems} item</span>
          <span className="block text-base font-bold">
            {formatRupiah(totalPrice)}
          </span>
        </span>
        <span className="text-sm font-semibold">Lihat Keranjang</span>
      </button>
    </div>
  );
}