import { createFileRoute } from "@tanstack/react-router";
import { ProgramCard } from "@/components/program-card";
import { SiteFrame } from "@/components/site-frame";
import { PROGRAMS } from "@/data/academy";
import { money } from "@/data/format";
import { buildView, rangeFor } from "@/data/ledger";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [{ title: "Programs · 589 Academy" }],
  }),
  component: ProgramsPage,
});

function ProgramsPage() {
  const range = rangeFor("30d");

  return (
    <SiteFrame>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <p className="text-sm text-brass">Programs</p>
        <h1 className="mt-2 max-w-2xl text-4xl sm:text-5xl">Pick a track. The desk is already linked.</h1>
        <p className="mt-4 max-w-2xl text-muted">
          Foundations is the first wallet. Field Games is the practice field. TVA is the watch under both,
          with one hundred institutional slots and ten lifetime locks.
        </p>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {PROGRAMS.map((program) => (
            <ProgramCard
              key={program.id}
              program={program}
              sample={money(buildView(range.from, range.to, program.id).revenue)}
            />
          ))}
        </div>
      </div>
    </SiteFrame>
  );
}
