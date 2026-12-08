import type { HTMLAttributes } from "react";

export type BadgeStatus = "baru" | "diproses" | "siap" | "meja";
export type BadgeSize = "sm" | "lg";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  status: BadgeStatus;
  /** lg = lebih besar, untuk layar tablet (KDS) */
  size?: BadgeSize;
}

// Background transparan (10%) + teks berwarna sesuai status
const statusStyles: Record<BadgeStatus, string> = {
  baru: "bg-status-bar-baru/10 text-status-bar-baru",
  diproses: "bg-status-diproses/10 text-status-diproses",
  siap: "bg-status-siap/10 text-status-siap",
  meja: "bg-arko-brown/10 text-arko-brown",
};

const defaultLabel: Record<BadgeStatus, string> = {
  baru: "Baru",
  diproses: "Diproses",
  siap: "Siap",
  meja: "Meja",
};

const sizes: Record<BadgeSize, string> = {
  sm: "px-3 py-1 text-xs",
  lg: "px-4 py-1.5 text-lg",
};

export default function Badge({
  status,
  size = "sm",
  className = "",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-full font-semibold",
        sizes[size],
        statusStyles[status],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children ?? defaultLabel[status]}
    </span>
  );
}