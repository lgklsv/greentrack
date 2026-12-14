import { ChartPalette, LayerCard, TimeseriesChart } from "@cloudflare/kumo";
import { echarts } from "#/shared/lib/echarts";
import { useElementHeight } from "#/shared/lib/use-element-height";

type ConsumptionChartProps = {
	label: string;
	unit: string;
	dailyAverage: number;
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

export function ConsumptionChart({
	label,
	unit,
	dailyAverage,
}: ConsumptionChartProps) {
	const [chartAreaRef, chartHeight] = useElementHeight<HTMLDivElement>();

	return (
		<LayerCard>
			<LayerCard.Secondary>Consumption Over Time</LayerCard.Secondary>
			<LayerCard.Primary className="min-h-80 flex-1">
				{/* Absolutely positioned so the chart fills the card without driving the row height. */}
				<div ref={chartAreaRef} className="absolute inset-4">
					<TimeseriesChart
						echarts={echarts}
						type="line"
						gradient
						height={chartHeight}
						data={[
							{
								name: label,
								data: mockDailyValues(dailyAverage),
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
				</div>
			</LayerCard.Primary>
		</LayerCard>
	);
}
