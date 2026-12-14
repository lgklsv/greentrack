import { cn, LayerCard, Text } from "@cloudflare/kumo";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { Sparkline } from "#/shared/ui/sparkline";

type KpiCardProps = {
	metric: string;
	label: string;
	value: number;
	unit: string;
	changePercent: number;
	trend: number[];
};

const numberFormat = new Intl.NumberFormat("en-US");

export function KpiCard({
	metric,
	label,
	value,
	unit,
	changePercent,
	trend,
}: KpiCardProps) {
	// Lower consumption is the desired direction for every tracked metric.
	const isImprovement = changePercent <= 0;
	const changeColor = isImprovement ? "text-kumo-success" : "text-kumo-danger";
	const sign = changePercent > 0 ? "+" : "";

	return (
		<LayerCard
			render={<Link to="/metrics/$metric" params={{ metric }} />}
			className="group"
		>
			<LayerCard.Secondary className="flex items-center justify-between">
				<span>{label}</span>
				<ArrowRightIcon className="size-4 text-kumo-subtle transition-transform group-hover:translate-x-0.5" />
			</LayerCard.Secondary>
			<LayerCard.Primary className="flex flex-col gap-1">
				<span className="text-3xl font-semibold text-kumo-default tabular-nums">
					{numberFormat.format(value)} {unit}
				</span>
				<Text size="sm" variant="secondary">
					<span className={changeColor}>
						{sign}
						{changePercent}%
					</span>{" "}
					vs. previous month
				</Text>
				<Sparkline
					values={trend}
					className={cn("mt-3 h-12 w-full", changeColor)}
				/>
			</LayerCard.Primary>
		</LayerCard>
	);
}
