import { createFileRoute } from "@tanstack/react-router";
import { BoardStrip } from "@/components/board-strip";
import { SiteFrame } from "@/components/site-frame";

export const Route = createFileRoute("/programs/$slug")({
  head: () => ({
    meta: [{ title: "AirBase of trust · Ahza Academy" }],
  }),
  component: ProgramPage,
});

function ProgramPage() {
  return (
    <SiteFrame>
      <BoardStrip />
    </SiteFrame>
  );
}
