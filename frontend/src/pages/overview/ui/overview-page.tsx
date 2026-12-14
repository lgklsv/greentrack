import { type DateRange, Grid } from "@cloudflare/kumo";
import { useState } from "react";
import { PageHeader } from "#/shared/ui/page-header";
import { getDefaultPeriod, PeriodPicker } from "#/shared/ui/period-picker";
import { DepartmentBreakdown } from "./department-breakdown";
import { KpiCard } from "./kpi-card";
import { MetricBreakdown } from "./metric-breakdown";

const KPIS = [
	{
		metric: "electricity",
		label: "Electricity",
		value: 42580,
		unit: "kWh",
		changePercent: -8.2,
		trend: [1420, 1510, 1380, 1460, 1350, 1390, 1300],
	},
	{
		metric: "water",
		label: "Water",
		value: 1240,
		unit: "m³",
		changePercent: 3.4,
		trend: [38, 36, 40, 39, 41, 40, 43],
	},
	{
		metric: "recycling",
		label: "Recycling",
		value: 3850,
		unit: "kg",
		changePercent: -5.1,
		trend: [135, 142, 128, 131, 126, 129, 121],
	},
];

export function OverviewPage() {
	const [period, setPeriod] = useState<DateRange | undefined>(getDefaultPeriod);

	return (
		<div className="flex flex-col gap-6">
			<PageHeader
				title="Sustainability Overview"
				actions={<PeriodPicker value={period} onChange={setPeriod} />}
			/>

			<Grid variant="1-3up" gap="sm">
				{KPIS.map((kpi) => (
					<KpiCard key={kpi.metric} {...kpi} />
				))}
			</Grid>

			<MetricBreakdown />
			<DepartmentBreakdown />
		</div>
	);
}
