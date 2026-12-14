import { createFileRoute, notFound } from "@tanstack/react-router";
import { MetricDetailsPage } from "#/pages/metric-details/ui/metric-details-page";

const METRICS = ["electricity", "water", "recycling"] as const;

export const Route = createFileRoute("/_app/metrics/$metric")({
	beforeLoad: ({ params }) => {
		if (!(METRICS as readonly string[]).includes(params.metric)) {
			throw notFound();
		}
	},
	component: MetricDetailsPage,
});
