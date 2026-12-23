import { createFileRoute } from "@tanstack/react-router";
import { getSummaryParams } from "#/entities/metric/model/period-search";
import { OverviewPage } from "#/pages/overview/ui/overview-page";
import { getSummarySuspenseQueryOptions } from "#/shared/api/generated/greentrack";
import { PageLoader } from "#/shared/ui/page-loader";
import { RouteError } from "#/shared/ui/route-error";

export const Route = createFileRoute("/_app/_overview/")({
	loaderDeps: ({ search }) => getSummaryParams(search),
	loader: async ({ context, deps }) => {
		await context.queryClient.query(getSummarySuspenseQueryOptions(deps));
	},
	component: OverviewPage,
	pendingComponent: PageLoader,
	errorComponent: RouteError,
});
