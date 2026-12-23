import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}

export function Button({
  variant = "secondary",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex min-h-10 items-center justify-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-[13px] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-40 ${variant === "primary" ? "border-[#3eaaff80] bg-linear-140 from-[#078cf8] to-[#005bca] text-white shadow-[inset_0_1px_0_#ffffff24,0_7px_22px_#006cd415] hover:from-[#0a84ff] hover:to-[#0a84ff]" : "border-line-strong bg-control text-foreground hover:bg-foreground/10"} ${className}`}
      {...props}
    />
  );
}

export function IconButton({
  className = "",
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full p-0 text-muted transition-colors duration-200 hover:bg-control hover:text-foreground disabled:cursor-not-allowed disabled:opacity-30 ${className}`}
      {...props}
    />
  );
}
