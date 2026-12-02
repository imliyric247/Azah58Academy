import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";

const NAV = [
  { to: "/", label: "Academy", match: "home" },
  { to: "/programs", label: "Programs", match: "programs" },
  { to: "/revenue", label: "Revenue", match: "revenue" },
] as const;

function isCurrent(path: string, match: (typeof NAV)[number]["match"]): boolean {
  if (match === "home") return path === "/";
  if (match === "programs") return path === "/programs" || path.startsWith("/programs/");
  return path === "/revenue";
}

export function SiteFrame({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (state) => state.location.pathname });

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur-md">
        <div className="h-0.5 bg-brass" />
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-2 rounded-md">
            <span className="grid size-9 place-items-center rounded-md bg-brass font-display text-sm text-brass-ink">
              589
            </span>
            <span className="font-display text-lg leading-none">Academy</span>
          </Link>
          <nav className="flex items-center gap-1" aria-label="Primary">
            {NAV.map((item) => {
              const current = isCurrent(path, item.match);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={current ? "page" : undefined}
                  className={
                    "inline-flex h-11 items-center rounded-md px-2 text-sm sm:px-3 " +
                    (current ? "bg-raised text-brass" : "text-fg hover:bg-raised")
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
      <main id="content" className="flex-1">
        {children}
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 pb-16 text-sm text-muted sm:flex-row sm:items-end sm:justify-between sm:px-6">
          <div>
            <p className="font-display text-lg text-fg">589 Academy</p>
            <p className="mt-1 max-w-md">
              Our own house. We never ask for a seed phrase. If a page does, it is not us.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <Link to="/" className="hover:text-fg">
              Academy
            </Link>
            <Link to="/programs" className="hover:text-fg">
              Programs
            </Link>
            <Link to="/revenue" search={{ program: "all" }} className="hover:text-fg">
              Revenue desk
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
