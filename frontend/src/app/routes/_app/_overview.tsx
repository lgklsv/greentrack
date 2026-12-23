import { createFileRoute, retainSearchParams } from "@tanstack/react-router";
import { validatePeriodSearch } from "#/entities/metric/model/period-search";
import { OverviewLayout } from "#/pages/overview/ui/overview-layout";

export const Route = createFileRoute("/_app/_overview")({
	validateSearch: validatePeriodSearch,
	search: { middlewares: [retainSearchParams(["from", "to"])] },
	component: OverviewLayout,
});
