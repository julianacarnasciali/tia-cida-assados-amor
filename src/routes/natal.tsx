import { createFileRoute } from "@tanstack/react-router";
import { NatalLanding } from "@/components/natal/NatalLanding";
import { CEIA_CANONICAL, natalHead } from "@/lib/natal-site";

export const Route = createFileRoute("/natal")({
  component: NatalPage,
  head: () => natalHead(CEIA_CANONICAL),
});

function NatalPage() {
  return <NatalLanding />;
}
