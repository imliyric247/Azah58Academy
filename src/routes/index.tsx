import { createFileRoute, Link } from "@tanstack/react-router";
import { ProgramCard } from "@/components/program-card";
import { SiteFrame } from "@/components/site-frame";
import { PROGRAMS } from "@/data/academy";
import { money, pct } from "@/data/format";
import { buildView, rangeFor } from "@/data/ledger";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [{ title: "589 Academy" }],
  }),
  component: Home,
});

function Home() {
  const range = rangeFor("30d");
  const house = buildView(range.from, range.to, "all");

  return (
    <SiteFrame>
      <section className="relative overflow-hidden border-b border-line">
        <div className="chart-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm text-brass">Independent academy</p>
            <h1 className="mt-3 text-4xl sm:text-6xl">589 Academy is its own house.</h1>
            <p className="mt-4 max-w-xl text-lg text-muted">
              Three tracks for people who have never held a wallet. Foundations on Coinbase and Xaman.
              Field games for seed phrases, scams, and drainers. TVA underneath, scouting the attacks.
              The temporary hosts are retired. The school and the books live here.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/programs"
                className="inline-flex h-11 items-center rounded-md bg-brass px-4 text-sm font-medium text-brass-ink"
              >
                See the programs
              </Link>
              <Link
                to="/revenue"
                search={{ program: "all" }}
                className="inline-flex h-11 items-center rounded-md border border-line bg-surface px-4 text-sm"
              >
                Open the revenue desk
              </Link>
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
              <Stat k="Tracks" v="3" />
              <Stat k="Beta learners" v="50+" />
              <Stat k="TVA slots" v="100" />
              <Stat k="Lifetime locks" v="10" />
            </dl>
          </div>
          <aside className="rounded-card border border-line bg-surface p-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted">House strip</span>
              <span className="text-sea">Sample · 30 days</span>
            </div>
            <ul className="mt-4 divide-y divide-line">
              {PROGRAMS.map((program) => {
                const slice = buildView(range.from, range.to, program.id);
                return (
                  <li key={program.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                    <div className="min-w-0">
                      <p className="text-sm text-brass">{program.index}</p>
                      <p className="text-lg">{program.name}</p>
                      <p className="text-sm text-muted">{program.kicker}</p>
                    </div>
                    <p className="text-right font-display text-2xl tabular-nums">{money(slice.revenue)}</p>
                  </li>
                );
              })}
            </ul>
            <div className="mt-2 grid grid-cols-3 gap-2 border-t border-line pt-4 text-sm">
              <Mini k="Revenue" v={money(house.revenue)} />
              <Mini k="Growth" v={pct(house.growth, true)} />
              <Mini k="Churn" v={pct(house.churn)} />
            </div>
            <Link
              to="/revenue"
              search={{ program: "all" }}
              className="mt-4 flex h-11 items-center justify-center rounded-md bg-brass text-sm font-medium text-brass-ink"
            >
              Open the linked desk
            </Link>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm text-brass">The tracks</p>
          <h2 className="mt-2 text-4xl">One school, three programs.</h2>
          <p className="mt-3 text-muted">
            Each track has its own page and its own line on the revenue desk. Filter the books to that
            program and the cards, charts, and table move with you.
          </p>
        </div>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {PROGRAMS.map((program) => (
            <ProgramCard
              key={program.id}
              program={program}
              sample={money(buildView(range.from, range.to, program.id).revenue)}
            />
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-3">
          <Step
            n="01"
            title="The website"
            body="The public school. Who it is for, what the three tracks teach, and the rule about phrases."
          />
          <Step
            n="02"
            title="The program"
            body="A track page: the modules, who walks in, and a link straight into that program’s books."
          />
          <Step
            n="03"
            title="The desk"
            body="Revenue, growth, and churn for the window you pick. Hover a row. Nothing here calls a server."
          />
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="text-sm text-brass">Our own thing</p>
          <h2 className="mt-2 text-4xl">The borrowed hosts are not the school.</h2>
          <p className="mt-4 text-muted">
            Earlier versions of 589 Academy sat on temporary hosts while the curriculum was being proved.
            Useful as a workshop. Not a home. This build keeps the three tracks, the games, and TVA, and
            links each one to the desk. Same school. Our name on the door.
          </p>
          <p className="mt-4 text-muted">
            Zachary Hudson started it for total beginners — Coinbase and Xaman, ages 21 to 70+, fifty-plus
            people from no wallet to a working one. The academy keeps that promise. We do not take custody,
            and we do not take phrases.
          </p>
        </div>
        <div className="rounded-card border border-line bg-surface p-6">
          <h3 className="text-2xl">What stayed, what changed</h3>
          <ul className="mt-4 flex flex-col gap-3 text-sm">
            <li className="border-b border-line pb-3">
              <span className="text-fg">Kept. </span>
              <span className="text-muted">Foundations, field games, and the TVA watch under both.</span>
            </li>
            <li className="border-b border-line pb-3">
              <span className="text-fg">Kept. </span>
              <span className="text-muted">One hundred institutional slots. Ten at 75% off, locked for life.</span>
            </li>
            <li className="border-b border-line pb-3">
              <span className="text-fg">New. </span>
              <span className="text-muted">This site is the address. The old links are not the front door.</span>
            </li>
            <li>
              <span className="text-fg">New. </span>
              <span className="text-muted">
                A revenue desk with date ranges, hover detail, and a breakdown for every offering.
              </span>
            </li>
          </ul>
          <Link
            to="/revenue"
            search={{ program: "tva" }}
            className="mt-6 inline-flex h-11 items-center rounded-md border border-line px-4 text-sm hover:bg-raised"
          >
            TVA books
          </Link>
        </div>
      </section>
    </SiteFrame>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="text-muted">{k}</dt>
      <dd className="font-display text-2xl tabular-nums text-fg">{v}</dd>
    </div>
  );
}

function Mini({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <p className="text-muted">{k}</p>
      <p className="tabular-nums text-fg">{v}</p>
    </div>
  );
}

function Step({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div>
      <p className="text-sm text-brass">{n}</p>
      <h3 className="mt-2 text-2xl">{title}</h3>
      <p className="mt-2 text-sm text-muted">{body}</p>
    </div>
  );
}
