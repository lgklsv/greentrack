import { ChartPalette, LayerCard, TimeseriesChart } from "@cloudflare/kumo";
import type { DailyTotal } from "#/shared/api/generated/greentrack.schemas";
import { parseCalendarDate } from "#/shared/lib/calendar-date";
import { echarts } from "#/shared/lib/echarts";
import { useElementHeight } from "#/shared/lib/use-element-height";

type ConsumptionChartProps = {
	label: string;
	unit: string;
	daily: DailyTotal[];
};

const numberFormat = new Intl.NumberFormat("en-US", {
	maximumFractionDigits: 1,
});
const dayFormat = new Intl.DateTimeFormat("en-US", {
	month: "short",
	day: "numeric",
});

export function ConsumptionChart({
	label,
	unit,
	daily,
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
								data: daily.map((day) => [
									parseCalendarDate(day.date).getTime(),
									day.value,
								]),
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
