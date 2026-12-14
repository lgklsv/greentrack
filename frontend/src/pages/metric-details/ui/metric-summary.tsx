import { LayerCard, Text } from "@cloudflare/kumo";

type MetricSummaryProps = {
	unit: string;
	total: number;
	dailyAverage: number;
	peak: number;
};

const numberFormat = new Intl.NumberFormat("en-US", {
	maximumFractionDigits: 1,
});

export function MetricSummary({
	unit,
	total,
	dailyAverage,
	peak,
}: MetricSummaryProps) {
	const stats = [
		{ label: "Total Consumption", value: total },
		{ label: "Daily Average", value: dailyAverage },
		{ label: "Peak Daily Consumption", value: peak },
	];

	return (
		<LayerCard className="grid grid-cols-1 divide-y divide-kumo-hairline p-0 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
			{stats.map((stat) => (
				<div key={stat.label} className="flex flex-col gap-1 p-4">
					<Text size="sm" variant="secondary">
						{stat.label}
					</Text>
					<span className="text-2xl font-semibold text-kumo-default tabular-nums">
						{numberFormat.format(stat.value)} {unit}
					</span>
				</div>
			))}
		</LayerCard>
	);
}
