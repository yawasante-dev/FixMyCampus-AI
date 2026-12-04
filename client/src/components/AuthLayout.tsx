import type { ReactNode } from "react";
import { BrandLogo, ThemeToggle } from "./ui";

interface AuthLayoutProps {
  heading: string;
  subheading: string;
  children: ReactNode;
}

export function AuthLayout({ heading, subheading, children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-cream lg:grid lg:h-screen lg:grid-cols-[45fr_55fr] lg:overflow-hidden">
      {/* Mobile / Tablet slim stationary header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-ink bg-ink px-6 py-4 text-cream lg:hidden">
        <BrandLogo inverted />
        <ThemeToggle className="border-cream/30 text-cream hover:border-cream hover:text-cream" />
      </header>

      {/* Desktop left brand panel (stationary) */}
      <aside className="hidden flex-col justify-between bg-ink p-12 text-cream lg:flex lg:h-screen">
        <div>
          <BrandLogo inverted />
        </div>

        {/* Quiet geometric architectural grid */}
        <div className="my-12 flex items-center justify-center">
          <svg
            viewBox="0 0 280 200"
            className="w-full max-w-[280px]"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="20"
              y="20"
              width="240"
              height="160"
              rx="4"
              className="stroke-cream/20"
              strokeWidth="1"
            />
            <line
              x1="20"
              y1="74"
              x2="260"
              y2="74"
              className="stroke-cream/15"
              strokeWidth="1"
            />
            <line
              x1="20"
              y1="128"
              x2="260"
              y2="128"
              className="stroke-cream/15"
              strokeWidth="1"
            />
            <line
              x1="100"
              y1="20"
              x2="100"
              y2="180"
              className="stroke-cream/15"
              strokeWidth="1"
            />
            <line
              x1="180"
              y1="20"
              x2="180"
              y2="180"
              className="stroke-cream/15"
              strokeWidth="1"
            />
            <rect
              x="100"
              y="74"
              width="80"
              height="54"
              className="stroke-accent"
              strokeWidth="1.5"
            />
            <circle cx="140" cy="101" r="4" className="fill-accent" />
          </svg>
        </div>

        <div className="max-w-sm">
          <p className="text-sm leading-relaxed text-cream/75">
            Campus issue reporting and automated department routing for students
            and facilities teams.
          </p>
        </div>
      </aside>

      {/* Right form panel (independently scrollable) */}
      <main className="relative flex min-h-[calc(100vh-61px)] justify-center bg-cream px-6 py-10 sm:px-10 lg:h-screen lg:min-h-0 lg:overflow-y-auto">
        <div className="absolute right-6 top-6 hidden lg:block">
          <ThemeToggle />
        </div>
        <div className="my-auto w-full max-w-[400px]">
          <div className="mb-8">
            <h1 className="font-serif text-3xl font-normal tracking-tight text-ink">
              {heading}
            </h1>
            <p className="mt-2 text-sm text-ink-muted">{subheading}</p>
          </div>

          {children}
        </div>
      </main>
    </div>
  );
}
