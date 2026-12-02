import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFrame } from "@/components/site-frame";
import { getProgram, linesFor, priceLabel, PROGRAMS } from "@/data/academy";
import { money, pct } from "@/data/format";
import { buildView, rangeFor } from "@/data/ledger";

export const Route = createFileRoute("/programs/$slug")({
  head: ({ params }) => {
    const program = getProgram(params.slug);
    return {
      meta: [{ title: program ? `${program.name} · 589 Academy` : "Program · 589 Academy" }],
    };
  },
  component: ProgramPage,
});

function ProgramPage() {
  const { slug } = Route.useParams();
  const program = getProgram(slug);

  if (!program) {
    return (
      <SiteFrame>
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h1 className="text-4xl">That track is not on the board.</h1>
          <Link to="/programs" className="mt-6 inline-flex h-11 items-center text-brass">
            All programs
          </Link>
        </div>
      </SiteFrame>
    );
  }

  const range = rangeFor("30d");
  const view = buildView(range.from, range.to, program.id);
  const lines = linesFor(program.id);

  return (
    <SiteFrame>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-3">
        <article className="lg:col-span-2">
          <p className="text-sm text-brass">
            Track {program.index} · {program.kicker}
          </p>
          <h1 className="mt-2 text-4xl sm:text-5xl">{program.name}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">{program.summary}</p>
          <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-muted">Who</dt>
              <dd>{program.forWhom}</dd>
            </div>
            <div>
              <dt className="text-muted">Length</dt>
              <dd>{program.length}</dd>
            </div>
            <div>
              <dt className="text-muted">Practice on</dt>
              <dd>{program.tools}</dd>
            </div>
          </dl>
          <ol className="mt-8 flex flex-col gap-3">
            {program.modules.map((module, index) => (
              <li key={module.title} className="rounded-card border border-line bg-surface p-5">
                <p className="text-sm text-brass">0{index + 1}</p>
                <h2 className="mt-1 text-2xl">{module.title}</h2>
                <p className="mt-2 text-muted">{module.body}</p>
              </li>
            ))}
          </ol>
        </article>
        <aside className="h-fit rounded-card border border-line bg-surface p-5 lg:sticky lg:top-24">
          <p className="text-sm text-muted">Linked desk · sample 30 days</p>
          <p className="mt-2 font-display text-4xl tabular-nums">{money(view.revenue)}</p>
          <p className="mt-1 text-sm text-muted">
            Growth {pct(view.growth, true)} · Churn {pct(view.churn)}
          </p>
          <Link
            to="/revenue"
            search={{ program: program.id }}
            className="mt-4 flex h-11 items-center justify-center rounded-md bg-brass text-sm font-medium text-brass-ink"
          >
            Open {program.name} revenue
          </Link>
          <h2 className="mt-6 text-xl">Illustrative list</h2>
          <ul className="mt-3 flex flex-col gap-3 text-sm">
            {lines.map((line) => (
              <li key={line.id} className="border-t border-line pt-3">
                <p className="text-fg">{line.name}</p>
                <p className="tabular-nums text-brass">{priceLabel(line)}</p>
                <p className="text-muted">{line.blurb}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">
            Dollars are a sample price book so the desk works offline. They are not a published tuition
            schedule. The slot count and the 75% lifetime lock are the offer.
          </p>
          <div className="mt-4 flex flex-col gap-2 text-sm">
            {PROGRAMS.filter((item) => item.id !== program.id).map((item) => (
              <Link key={item.id} to="/programs/$slug" params={{ slug: item.id }} className="text-fg hover:text-brass">
                {item.index} {item.name}
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </SiteFrame>
  );
}
