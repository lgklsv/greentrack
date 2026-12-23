import { Grid } from "@cloudflare/kumo";
import { useLoaderDeps, useParams } from "@tanstack/react-router";
import { METRIC_COLORS } from "#/entities/metric/model/metric-colors";
import { METRIC_LABELS } from "#/entities/metric/model/metric-labels";
import { NoPeriodData } from "#/entities/metric/ui/no-period-data";
import { useSummarySuspense } from "#/shared/api/generated/greentrack";
import type { MetricName } from "#/shared/api/generated/greentrack.schemas";
import { ConsumptionChart } from "./consumption-chart";
import { DepartmentShareChart } from "./department-share-chart";
import { MetricSummary } from "./metric-summary";

const ROUTE_ID = "/_app/metrics/$metric/";

export function MetricDetailsPage() {
	// The route only accepts known metric names.
	const name = useParams({ from: ROUTE_ID }).metric as MetricName;
	const label = METRIC_LABELS[name];
	const params = useLoaderDeps({ from: ROUTE_ID });
	const { metrics } = useSummarySuspense(params).data;
	const metric = metrics.find((item) => item.name === name);

	if (!metric || metric.daily.length === 0) {
		return (
			<NoPeriodData title={`No ${label.toLowerCase()} data for this period`} />
		);
	}

	const { unit, total, daily, departments } = metric;
	return (
		<>
			<MetricSummary
				unit={unit}
				total={total}
				dailyAverage={total / daily.length}
				peak={Math.max(...daily.map((day) => day.value))}
			/>
			<Grid variant="2-1" gap="sm">
				<ConsumptionChart
					label={label}
					unit={unit}
					color={METRIC_COLORS[name]}
					daily={daily}
				/>
				<DepartmentShareChart unit={unit} departments={departments} />
			</Grid>
		</>
	);
}
