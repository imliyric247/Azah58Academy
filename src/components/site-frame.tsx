import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur-md">
        <div className="h-0.5 bg-brass" />
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 py-3 sm:px-6">
          <Link to="/" className="flex min-w-0 items-center gap-2 rounded-md">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brass font-display text-sm text-brass-ink">
              A
            </span>
            <span className="min-w-0">
              <span className="block font-display text-lg leading-none">Ahza Academy</span>
              <span className="block text-xs text-brass">A Cryptic Freedom company</span>
            </span>
          </Link>
          <p className="text-sm text-muted">AirBase of trust</p>
        </div>
      </header>
      <main id="content" className="flex-1">
        {children}
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto max-w-6xl px-4 py-8 pb-16 text-sm text-muted sm:px-6">
          <p className="font-display text-lg text-fg">Ahza Academy</p>
          <p className="mt-1 max-w-xl">
            AirBase of trust. The figures are what Coinbase reported. It does not invent a profit.
          </p>
        </div>
      </footer>
    </div>
  );
}
