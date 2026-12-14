import { type DateRange, LinkButton, Text } from "@cloudflare/kumo";
import { ArrowLeftIcon } from "@phosphor-icons/react";
import { useParams } from "@tanstack/react-router";
import { useState } from "react";
import { getDefaultPeriod, PeriodPicker } from "#/shared/ui/period-picker";
import { MetricSummary } from "./metric-summary";

const METRICS: Record<
	string,
	{
		label: string;
		unit: string;
		total: number;
		dailyAverage: number;
		peak: number;
	}
> = {
	electricity: {
		label: "Electricity",
		unit: "kWh",
		total: 42580,
		dailyAverage: 1419.3,
		peak: 1840,
	},
	water: {
		label: "Water",
		unit: "m³",
		total: 1240,
		dailyAverage: 41.3,
		peak: 58.6,
	},
	recycling: {
		label: "Recycling",
		unit: "kg",
		total: 3850,
		dailyAverage: 128.3,
		peak: 176.4,
	},
};

export function MetricDetailsPage() {
	const { metric } = useParams({ from: "/_app/metrics/$metric" });
	const { label, ...summary } = METRICS[metric];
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

			<MetricSummary {...summary} />
		</div>
	);
}
