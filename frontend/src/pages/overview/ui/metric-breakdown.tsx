import { Empty, LayerCard, Select, TimeseriesChart } from "@cloudflare/kumo";
import { useState } from "react";
import { METRIC_COLORS } from "#/entities/metric/model/metric-colors";
import { METRIC_LABELS } from "#/entities/metric/model/metric-labels";
import type {
	Metric,
	MetricName,
} from "#/shared/api/generated/greentrack.schemas";
import { parseCalendarDate } from "#/shared/lib/calendar-date";
import { echarts } from "#/shared/lib/echarts";

const numberFormat = new Intl.NumberFormat("en-US", {
	maximumFractionDigits: 1,
});
const dayFormat = new Intl.DateTimeFormat("en-US", {
	month: "short",
	day: "numeric",
});

export function MetricBreakdown({ metrics }: { metrics: Metric[] }) {
	const [selected, setSelected] = useState<MetricName>("electricity");
	const metric = metrics.find((item) => item.name === selected);
	const label = METRIC_LABELS[selected];

	return (
		<LayerCard>
			<LayerCard.Secondary className="flex items-center justify-between">
				<span>Metric Breakdown</span>
				<Select
					aria-label="Metric"
					size="sm"
					className="w-36"
					value={selected}
					onValueChange={(value) =>
						setSelected((value as MetricName) ?? selected)
					}
					items={METRIC_LABELS}
				/>
			</LayerCard.Secondary>
			<LayerCard.Primary>
				{metric && metric.daily.length > 0 ? (
					<TimeseriesChart
						echarts={echarts}
						type="bar"
						height={300}
						data={[
							{
								name: label,
								data: metric.daily.map((day) => [
									parseCalendarDate(day.date).getTime(),
									day.value,
								]),
								color: METRIC_COLORS[selected],
							},
						]}
						xAxisTickFormat={(timestamp) => dayFormat.format(timestamp)}
						tooltipTimestampFormat={(timestamp) => dayFormat.format(timestamp)}
						tooltipValueFormat={(value) =>
							`${numberFormat.format(value)} ${metric.unit}`
						}
						ariaDescription={`Daily ${label.toLowerCase()} consumption`}
					/>
				) : (
					<Empty
						size="sm"
						className="rounded-none border-none bg-transparent"
						title={`No ${label.toLowerCase()} data for this period`}
					/>
				)}
			</LayerCard.Primary>
		</LayerCard>
	);
}
