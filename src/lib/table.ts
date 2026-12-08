// src/lib/table.ts
// Nomor meja dari QR (?meja=07). Disimpan di sessionStorage supaya tetap ada
// setelah pelanggan berpindah halaman (Menu, Keranjang, dst).

const KEY = "arko-table";
const DEFAULT_TABLE = "07";

export function getTableNumber(): string {
  const fromUrl = new URLSearchParams(window.location.search).get("meja");
  if (fromUrl) {
    const padded = fromUrl.trim().padStart(2, "0");
    try {
      sessionStorage.setItem(KEY, padded);
    } catch {
      /* storage tidak tersedia, abaikan */
    }
    return padded;
  }
  try {
    return sessionStorage.getItem(KEY) ?? DEFAULT_TABLE;
  } catch {
    return DEFAULT_TABLE;
  }
}

/** Contoh: "Meja 07" */
export function getTableName(): string {
  return `Meja ${getTableNumber()}`;
}