import { useState } from "react";
import Button from "../ui/Button";
import Card from "../ui/Card";
import { formatRupiah } from "../../lib/mockData";
import type { MenuItem as MenuItemData } from "../../lib/mockData";

interface MenuItemProps {
  item: MenuItemData;
  onAdd: (item: MenuItemData) => void;
}

export default function MenuItem({ item, onAdd }: MenuItemProps) {
  // Jika gambar belum ada di /public/images, tampilkan huruf pertama sebagai placeholder
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <Card className="flex items-center gap-3 p-3">
      <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-arko-brown/10">
        {imgFailed ? (
          <span className="text-2xl font-bold text-arko-brown">
            {item.name.charAt(0)}
          </span>
        ) : (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-semibold text-gray-900">
          {item.name}
        </h3>
        <p className="line-clamp-2 text-xs text-gray-500">{item.description}</p>
        <p className="mt-1 text-sm font-bold text-arko-brown">
          {formatRupiah(item.price)}
        </p>
      </div>

      <Button size="sm" onClick={() => onAdd(item)} aria-label={`Tambah ${item.name}`}>
        Tambah
      </Button>
    </Card>
  );
}