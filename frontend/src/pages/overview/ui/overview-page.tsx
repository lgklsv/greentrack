import { Grid } from "@cloudflare/kumo";
import { useLoaderDeps } from "@tanstack/react-router";
import { NoPeriodData } from "#/entities/metric/ui/no-period-data";
import { useSummarySuspense } from "#/shared/api/generated/greentrack";
import { DepartmentBreakdown } from "./department-breakdown";
import { KpiCard } from "./kpi-card";
import { MetricBreakdown } from "./metric-breakdown";

export function OverviewPage() {
	const params = useLoaderDeps({ from: "/_app/_overview/" });
	const { metrics } = useSummarySuspense(params).data;

	if (metrics.every((metric) => metric.daily.length === 0)) {
		return <NoPeriodData title="No data for this period" />;
	}

	return (
		<>
			<Grid variant="1-3up" gap="sm">
				{metrics.map((metric) => (
					<KpiCard key={metric.name} metric={metric} />
				))}
			</Grid>
			<MetricBreakdown metrics={metrics} />
			<DepartmentBreakdown metrics={metrics} />
		</>
	);
}
