import { createFileRoute } from "@tanstack/react-router";
import { OverviewPage } from "#/pages/overview/ui/overview-page";

export const Route = createFileRoute("/_app/")({
	component: OverviewPage,
});
