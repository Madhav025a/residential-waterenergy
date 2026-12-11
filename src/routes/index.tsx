import { createFileRoute } from "@tanstack/react-router";
import { ResidentialPage, residentialHead } from "@/components/site/ResidentialPage";

export const Route = createFileRoute("/")({
  head: residentialHead,
  component: ResidentialPage,
});
