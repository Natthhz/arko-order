import type { HTMLAttributes } from "react";

export type CardProps = HTMLAttributes<HTMLDivElement>;

export default function Card({ className = "", ...props }: CardProps) {
  return (
    <div
      className={["rounded-2xl border border-gray-200 bg-white", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}