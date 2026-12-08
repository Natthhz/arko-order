import { useState } from "react";
import Button from "../components/ui/Button";
import MenuItem from "../components/customer/MenuItem";
import CartBar from "../components/customer/CartBar";
import ItemDetailSheet from "../components/customer/ItemDetailSheet";
import { menuItems, menuCategories } from "../lib/mockData";
import type { MenuItem as MenuItemData } from "../lib/mockData";
import { getTableName } from "../lib/table";
import { useCartStore } from "../store/useCartStore";

type CategoryTab = (typeof menuCategories)[number];

/** Pilihan suhu & level manis hanya untuk kategori Kopi */
const COFFEE_TEMPERATURES = ["Panas", "Dingin"];
const COFFEE_SWEETNESS = ["Normal", "Kurang manis"];

export default function Menu() {
  const [category, setCategory] = useState<CategoryTab>("Semua");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<MenuItemData | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const addItemWithOptions = useCartStore((s) => s.addItemWithOptions);

  const openDetail = (item: MenuItemData) => {
    setSelected(item);
    setSheetOpen(true);
  };

  const keyword = query.trim().toLowerCase();
  const visibleItems = menuItems.filter(
    (m) =>
      (category === "Semua" || m.category === category) &&
      (keyword === "" || m.name.toLowerCase().includes(keyword))
  );

  const isCoffee = selected?.category === "Kopi";

  return (
    <div className="px-4 pb-28 pt-6">
      {/* Header */}
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Menu</h1>
        <span className="rounded-full bg-arko-brown/10 px-3 py-1 text-sm font-semibold text-arko-brown">
          {getTableName()}
        </span>
      </header>

      {/* Search */}
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Cari menu..."
        aria-label="Cari menu"
        className="mt-4 h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 placeholder:text-gray-400 focus:border-arko-brown focus:outline-none focus:ring-2 focus:ring-arko-brown/30"
      />

      {/* Tab kategori */}
      <div
        role="tablist"
        aria-label="Kategori menu"
        className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {menuCategories.map((c) => (
          <Button
            key={c}
            role="tab"
            aria-selected={category === c}
            size="sm"
            variant={category === c ? "primary" : "outline"}
            className="shrink-0 whitespace-nowrap"
            onClick={() => setCategory(c)}
          >
            {c}
          </Button>
        ))}
      </div>

      {/* Daftar menu: tombol Tambah membuka bottom sheet detail */}
      <ul className="mt-4 space-y-3">
        {visibleItems.map((item) => (
          <li key={item.id}>
            <MenuItem item={item} onAdd={openDetail} />
          </li>
        ))}
      </ul>

      {visibleItems.length === 0 && (
        <p className="mt-10 text-center text-sm text-gray-500">
          Menu tidak ditemukan. Coba kata kunci lain.
        </p>
      )}

      <CartBar />

      <ItemDetailSheet
        item={selected}
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        onAdd={addItemWithOptions}
        temperatures={isCoffee ? COFFEE_TEMPERATURES : []}
        sweetnessLevels={isCoffee ? COFFEE_SWEETNESS : []}
      />
    </div>
  );
}