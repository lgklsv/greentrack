import { cn, LayerCard, Text } from "@cloudflare/kumo";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { METRIC_LABELS } from "#/entities/metric/model/metric-labels";
import type { Metric } from "#/shared/api/generated/greentrack.schemas";
import { Sparkline } from "#/shared/ui/sparkline";

const numberFormat = new Intl.NumberFormat("en-US", {
	maximumFractionDigits: 1,
});
const changeFormat = new Intl.NumberFormat("en-US", {
	style: "percent",
	maximumFractionDigits: 1,
	signDisplay: "exceptZero",
});

function getChangeColor(metric: Metric, change: number) {
	if (change === 0) return "text-kumo-subtle";
	// More recycling is better; for electricity and water, less is better.
	const isImprovement = metric.name === "recycling" ? change > 0 : change < 0;
	return isImprovement ? "text-kumo-success" : "text-kumo-danger";
}

export function KpiCard({ metric }: { metric: Metric }) {
	const { name, unit, total, previousTotal, daily } = metric;
	const hasData = daily.length > 0;
	const change =
		hasData && previousTotal > 0
			? (total - previousTotal) / previousTotal
			: undefined;
	const changeColor =
		change === undefined ? "text-kumo-subtle" : getChangeColor(metric, change);

	return (
		<LayerCard
			render={<Link to="/metrics/$metric" params={{ metric: name }} />}
			className="group"
		>
			<LayerCard.Secondary className="flex items-center justify-between">
				<span>{METRIC_LABELS[name]}</span>
				<ArrowRightIcon className="size-4 text-kumo-subtle transition-transform group-hover:translate-x-0.5" />
			</LayerCard.Secondary>
			<LayerCard.Primary className="flex flex-col gap-1">
				<span className="text-3xl font-semibold text-kumo-default tabular-nums">
					{hasData ? `${numberFormat.format(total)} ${unit}` : "No data"}
				</span>
				<Text size="sm" variant="secondary">
					{change === undefined ? (
						"No comparison with previous period"
					) : (
						<>
							<span className={changeColor}>{changeFormat.format(change)}</span>{" "}
							vs. previous period
						</>
					)}
				</Text>
				<div className="mt-3 h-12">
					{daily.length > 1 && (
						<Sparkline
							values={daily.map((day) => day.value)}
							className={cn("size-full", changeColor)}
						/>
					)}
				</div>
			</LayerCard.Primary>
		</LayerCard>
	);
}
