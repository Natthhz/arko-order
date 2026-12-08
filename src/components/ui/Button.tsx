import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "baru"
  | "diproses"
  | "siap";
/** sm = chip/pill kecil, mobile = tinggi min 48px, tablet = tinggi min 64px (KDS dapur) */
export type ButtonSize = "sm" | "mobile" | "tablet";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const base =
  "inline-flex items-center justify-center font-semibold " +
  "transition-colors duration-150 select-none " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-arko-brown focus-visible:ring-offset-2 " +
  "disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-arko-brown text-white hover:bg-arko-brown/90 active:bg-arko-brown/80",
  secondary:
    "border-2 border-arko-brown bg-white text-arko-brown hover:bg-arko-brown/5 active:bg-arko-brown/10",
  outline:
    "border border-gray-300 bg-white text-gray-800 hover:bg-gray-50 active:bg-gray-100",
  // Varian status (dipakai tombol aksi di KDS)
  baru: "bg-status-bar-baru text-white hover:bg-status-bar-baru/90 active:bg-status-bar-baru/80",
  diproses:
    "bg-status-diproses text-white hover:bg-status-diproses/90 active:bg-status-diproses/80",
  siap: "bg-status-siap text-white hover:bg-status-siap/90 active:bg-status-siap/80",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-[36px] rounded-full px-4 text-sm",
  mobile: "min-h-touch-mobile rounded-xl px-5 text-base",
  tablet: "min-h-touch-tablet rounded-xl px-8 text-xl",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "mobile",
    fullWidth = false,
    className = "",
    type = "button",
    ...props
  },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      className={[
        base,
        variants[variant],
        sizes[size],
        fullWidth ? "w-full" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
});

export default Button;