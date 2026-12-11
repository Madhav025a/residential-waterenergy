import { createFileRoute } from "@tanstack/react-router";
import { ResidentialPage, residentialHead } from "@/components/site/ResidentialPage";

// Kept so older /residential links keep working; the page now lives at /.
export const Route = createFileRoute("/residential")({
  head: residentialHead,
  component: ResidentialPage,
});
