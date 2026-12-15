import { createFileRoute } from "@tanstack/react-router";
import { NatalLanding } from "@/components/natal/NatalLanding";
import { natalHead, SITE_PRINCIPAL } from "@/lib/natal-site";

export const Route = createFileRoute("/natal")({
  component: NatalPage,
  head: () => natalHead(`${SITE_PRINCIPAL}/natal`),
});

function NatalPage() {
  return <NatalLanding />;
}
