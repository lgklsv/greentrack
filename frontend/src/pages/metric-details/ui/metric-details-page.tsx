import { type DateRange, Grid, LinkButton, Text } from "@cloudflare/kumo";
import { ArrowLeftIcon } from "@phosphor-icons/react";
import { useParams } from "@tanstack/react-router";
import { useState } from "react";
import { getDefaultPeriod, PeriodPicker } from "#/shared/ui/period-picker";
import { ConsumptionChart } from "./consumption-chart";
import { DepartmentShareChart } from "./department-share-chart";
import { MetricSummary } from "./metric-summary";
import { RecordsTable } from "./records-table";

const METRICS: Record<
	string,
	{
		label: string;
		unit: string;
		total: number;
		dailyAverage: number;
		peak: number;
		departments: number[];
	}
> = {
	electricity: {
		label: "Electricity",
		unit: "kWh",
		total: 42580,
		dailyAverage: 1419.3,
		peak: 1840,
		departments: [14820, 11240, 7360, 5410, 3750],
	},
	water: {
		label: "Water",
		unit: "m³",
		total: 1240,
		dailyAverage: 41.3,
		peak: 58.6,
		departments: [412, 268, 195, 174, 191],
	},
	recycling: {
		label: "Recycling",
		unit: "kg",
		total: 3850,
		dailyAverage: 128.3,
		peak: 176.4,
		departments: [1180, 940, 760, 520, 450],
	},
};

const DEPARTMENT_NAMES = [
	"Engineering",
	"Computer Science",
	"Library",
	"Administration",
	"Student Housing",
];

export function MetricDetailsPage() {
	const { metric } = useParams({ from: "/_app/metrics/$metric" });
	const { label, unit, total, dailyAverage, peak, departments } =
		METRICS[metric];
	const departmentValues = DEPARTMENT_NAMES.map((name, index) => ({
		name,
		value: departments[index],
	}));
	const [period, setPeriod] = useState<DateRange | undefined>(getDefaultPeriod);

	return (
		<div className="flex flex-col gap-6">
			<div className="flex flex-wrap items-center justify-between gap-4">
				<div className="flex items-center gap-3">
					<LinkButton
						href="/"
						variant="outline"
						shape="square"
						icon={ArrowLeftIcon}
						aria-label="Back to overview"
					/>
					<Text variant="heading" size="lg" as="h1">
						{label}
					</Text>
				</div>
				<PeriodPicker value={period} onChange={setPeriod} />
			</div>

			<MetricSummary
				unit={unit}
				total={total}
				dailyAverage={dailyAverage}
				peak={peak}
			/>

			<Grid variant="2-1" gap="sm">
				<ConsumptionChart
					label={label}
					unit={unit}
					dailyAverage={dailyAverage}
				/>
				<DepartmentShareChart unit={unit} departments={departmentValues} />
			</Grid>

			<RecordsTable label={label} unit={unit} departments={departmentValues} />
		</div>
	);
}
