import { createFileRoute } from "@tanstack/react-router";
import { RevenueDesk } from "@/components/revenue-desk";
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
    meta: [{ title: "Revenue desk · 589 Academy" }],
  }),
  component: RevenuePage,
});

function RevenuePage() {
  const { program } = Route.useSearch();
  const navigate = Route.useNavigate();

  return (
    <SiteFrame>
      <RevenueDesk
        program={program}
        onProgram={(next) => {
          void navigate({ search: { program: next } });
        }}
      />
    </SiteFrame>
  );
}
