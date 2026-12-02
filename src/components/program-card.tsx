import { Link } from "@tanstack/react-router";
import type { Program } from "@/data/academy";

export function ProgramCard({ program, sample }: { program: Program; sample?: string }) {
  return (
    <article className="flex flex-col rounded-card border border-line bg-surface p-5">
      <p className="text-sm text-brass">{program.index}</p>
      <h2 className="mt-2 text-3xl">{program.name}</h2>
      <p className="mt-1 text-sm text-muted">{program.kicker}</p>
      <p className="mt-4 text-fg">{program.summary}</p>
      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div>
          <dt className="text-muted">Length</dt>
          <dd>{program.length}</dd>
        </div>
        <div>
          <dt className="text-muted">Practice</dt>
          <dd>{program.tools}</dd>
        </div>
      </dl>
      {sample ? (
        <p className="mt-4 text-sm text-muted">
          Sample, last 30 days <span className="tabular-nums text-fg">{sample}</span>
        </p>
      ) : null}
      <div className="mt-5 flex flex-wrap gap-2">
        <Link
          to="/programs/$slug"
          params={{ slug: program.id }}
          className="inline-flex h-11 items-center rounded-md bg-brass px-4 text-sm font-medium text-brass-ink"
        >
          Open track
        </Link>
        <Link
          to="/revenue"
          search={{ program: program.id }}
          className="inline-flex h-11 items-center rounded-md border border-line px-4 text-sm text-fg hover:bg-raised"
        >
          Linked revenue
        </Link>
      </div>
    </article>
  );
}
