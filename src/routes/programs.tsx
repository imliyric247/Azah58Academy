import { createFileRoute } from "@tanstack/react-router";
import { BoardStrip } from "@/components/board-strip";
import { SiteFrame } from "@/components/site-frame";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [{ title: "AirBase of trust · Ahza Academy" }],
  }),
  component: ProgramsPage,
});

function ProgramsPage() {
  return (
    <SiteFrame>
      <BoardStrip />
    </SiteFrame>
  );
}
