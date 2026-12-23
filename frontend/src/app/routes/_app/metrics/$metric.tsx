import {
	createFileRoute,
	notFound,
	retainSearchParams,
} from "@tanstack/react-router";
import { validatePeriodSearch } from "#/entities/metric/model/period-search";
import { MetricDetailsLayout } from "#/pages/metric-details/ui/metric-details-layout";
import { MetricName } from "#/shared/api/generated/greentrack.schemas";

export const Route = createFileRoute("/_app/metrics/$metric")({
	validateSearch: validatePeriodSearch,
	search: { middlewares: [retainSearchParams(["from", "to"])] },
	beforeLoad: ({ params }) => {
		if (!Object.hasOwn(MetricName, params.metric)) throw notFound();
	},
	component: MetricDetailsLayout,
});
