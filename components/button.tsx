import { ArrowRight, Play } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type ButtonProps = ComponentPropsWithoutRef<"a"> & {
  children: ReactNode;
  variant?: "primary" | "secondary";
  icon?: "arrow" | "play";
};

export function Button({
  children,
  className = "",
  variant = "primary",
  icon = "arrow",
  ...props
}: ButtonProps) {
  const Icon = icon === "play" ? Play : ArrowRight;
  const styles =
    variant === "primary"
      ? "bg-brand-500 text-white shadow-glow hover:bg-brand-600"
      : "border border-line bg-white text-ink shadow-sm hover:border-brand-100 hover:bg-brand-50";

  return (
    <a
      className={`group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-brand-100 ${styles} ${className}`}
      {...props}
    >
      {icon === "play" ? <Icon className="size-4 fill-current" /> : null}
      <span>{children}</span>
      {icon === "arrow" ? (
        <span className="grid size-6 place-items-center rounded-full bg-white/18 transition group-hover:translate-x-0.5">
          <Icon className="size-4" />
        </span>
      ) : null}
    </a>
  );
}
