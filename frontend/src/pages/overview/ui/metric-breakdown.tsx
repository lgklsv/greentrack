import {
	ChartPalette,
	LayerCard,
	Select,
	TimeseriesChart,
} from "@cloudflare/kumo";
import { useState } from "react";
import { echarts } from "#/shared/lib/echarts";

type Metric = "electricity" | "water" | "recycling";

const METRICS: Record<Metric, { label: string; unit: string; base: number }> = {
	electricity: { label: "Electricity", unit: "kWh", base: 1400 },
	water: { label: "Water", unit: "m³", base: 40 },
	recycling: { label: "Recycling", unit: "kg", base: 130 },
};

const SELECT_ITEMS = {
	electricity: METRICS.electricity.label,
	water: METRICS.water.label,
	recycling: METRICS.recycling.label,
};

const numberFormat = new Intl.NumberFormat("en-US", {
	maximumFractionDigits: 1,
});
const dayFormat = new Intl.DateTimeFormat("en-US", {
	month: "short",
	day: "numeric",
});

function mockDailyValues(base: number): [number, number][] {
	return Array.from({ length: 30 }, (_, index) => {
		const day = new Date(2026, 10, index + 1);
		const isWeekend = day.getDay() === 0 || day.getDay() === 6;
		const wave = Math.sin(index * 1.7) * 0.12 + Math.cos(index * 0.6) * 0.08;
		const value = base * (1 + wave) * (isWeekend ? 0.7 : 1);
		return [day.getTime(), Math.round(value * 10) / 10];
	});
}

export function MetricBreakdown() {
	const [metric, setMetric] = useState<Metric>("electricity");
	const { label, unit, base } = METRICS[metric];

	return (
		<LayerCard>
			<LayerCard.Secondary className="flex items-center justify-between">
				<span>Metric Breakdown</span>
				<Select
					aria-label="Metric"
					size="sm"
					className="w-36"
					value={metric}
					onValueChange={(value) => setMetric((value as Metric) ?? metric)}
					items={SELECT_ITEMS}
				/>
			</LayerCard.Secondary>
			<LayerCard.Primary>
				<TimeseriesChart
					echarts={echarts}
					type="bar"
					height={300}
					data={[
						{
							name: label,
							data: mockDailyValues(base),
							color: ChartPalette.categorical(0),
						},
					]}
					xAxisTickFormat={(timestamp) => dayFormat.format(timestamp)}
					tooltipTimestampFormat={(timestamp) => dayFormat.format(timestamp)}
					tooltipValueFormat={(value) =>
						`${numberFormat.format(value)} ${unit}`
					}
					ariaDescription={`Daily ${label.toLowerCase()} consumption`}
				/>
			</LayerCard.Primary>
		</LayerCard>
	);
}
