import { createFileRoute } from "@tanstack/react-router";
import { BoardStrip } from "@/components/board-strip";
import { SiteFrame } from "@/components/site-frame";
import type { ProgramFilter } from "@/data/ledger";

export const Route = createFileRoute("/revenue")({
  validateSearch: (search: Record<string, unknown>): { program: ProgramFilter } => {
    const program = search.program;
    if (program === "foundations" || program === "field-games" || program === "tva") {
      return { program };
    }
    return { program: "all" };
  },
  head: () => ({
    meta: [{ title: "AirBase of trust · Ahza Academy" }],
  }),
  component: RevenuePage,
});

function RevenuePage() {
  return (
    <SiteFrame>
      <BoardStrip />
    </SiteFrame>
  );
}
