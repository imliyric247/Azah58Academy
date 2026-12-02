import { createFileRoute } from "@tanstack/react-router";
import { BoardStrip } from "@/components/board-strip";
import { SiteFrame } from "@/components/site-frame";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [{ title: "AirBase of trust · Ahza Academy" }],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteFrame>
      <BoardStrip />
    </SiteFrame>
  );
}
