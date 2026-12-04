import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import { MapPin, Moon, Sun } from "lucide-react";
import { useTheme } from "../context/themeContextValue";

export function BrandLogo({
  inverted = false,
  to = "/",
}: {
  inverted?: boolean;
  to?: string;
}) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center gap-2.5 text-base font-medium tracking-tight transition-opacity duration-150 hover:opacity-80 ${
        inverted ? "text-cream" : "text-ink"
      }`}
    >
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-sm border ${
          inverted
            ? "border-cream/30 text-accent"
            : "border-ink bg-ink text-cream"
        }`}
      >
        <MapPin size={16} strokeWidth={1.5} />
      </span>
      <span>
        FixMyCampus <span className="text-accent">AI</span>
      </span>
    </Link>
  );
}

type ButtonVariant = "primary" | "accent" | "outline";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  fullWidth?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-ink text-cream hover:bg-ink-muted border border-ink",
  accent:
    "bg-accent text-cream hover:bg-accent-hover border border-accent",
  outline:
    "bg-transparent text-ink border border-line hover:border-ink hover:bg-cream-card",
};

export function Button({
  variant = "primary",
  fullWidth = false,
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-ui px-4 py-2.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60 ${
        variantClasses[variant]
      } ${fullWidth ? "w-full" : ""} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  helperText?: string;
  rightSlot?: ReactNode;
}

export function FormField({
  label,
  id,
  helperText,
  rightSlot,
  className = "",
  ...props
}: FormFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-ink"
      >
        {label}
      </label>
      <div className="relative flex items-center">
        <input
          id={id}
          className={`w-full rounded-ui border border-line bg-cream px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle transition-colors duration-150 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent ${
            rightSlot ? "pr-10" : ""
          } ${className}`}
          {...props}
        />
        {rightSlot && (
          <div className="absolute right-3 flex items-center">{rightSlot}</div>
        )}
      </div>
      {helperText && (
        <p className="mt-1.5 text-xs text-ink-subtle">{helperText}</p>
      )}
    </div>
  );
}

export function StatusMessage({
  type,
  message,
}: {
  type: "error" | "success";
  message: string;
}) {
  return (
    <div
      role="alert"
      className={`rounded-ui border px-3.5 py-2.5 text-sm ${
        type === "error"
          ? "border-accent bg-cream-card text-accent"
          : "border-ink bg-cream-card text-ink"
      }`}
    >
      {message}
    </div>
  );
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`inline-flex items-center justify-center rounded-ui border border-line p-2 text-ink-muted transition-colors duration-150 hover:border-ink hover:text-ink ${className}`}
    >
      {isDark ? (
        <Sun size={16} strokeWidth={1.5} />
      ) : (
        <Moon size={16} strokeWidth={1.5} />
      )}
    </button>
  );
}
