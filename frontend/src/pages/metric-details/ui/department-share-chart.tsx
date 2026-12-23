import { Chart, ChartPalette, LayerCard, Text } from "@cloudflare/kumo";
import type { DepartmentTotal } from "#/shared/api/generated/greentrack.schemas";
import { echarts } from "#/shared/lib/echarts";

type DepartmentShareChartProps = {
	unit: string;
	departments: DepartmentTotal[];
};

const numberFormat = new Intl.NumberFormat("en-US", {
	maximumFractionDigits: 1,
});
const MAX_SLICES = 5;

function groupSmallDepartments(departments: DepartmentTotal[]) {
	const sorted = [...departments].sort((a, b) => b.value - a.value);
	if (sorted.length <= MAX_SLICES) return sorted;

	const top = sorted.slice(0, MAX_SLICES - 1);
	const other = sorted
		.slice(MAX_SLICES - 1)
		.reduce((sum, item) => sum + item.value, 0);
	return [...top, { name: "Other", value: other }];
}

const percentFormat = new Intl.NumberFormat("en-US", {
	style: "percent",
	maximumFractionDigits: 0,
});

export function DepartmentShareChart({
	unit,
	departments,
}: DepartmentShareChartProps) {
	const total = departments.reduce((sum, item) => sum + item.value, 0);
	const items = groupSmallDepartments(departments).map((department, index) => ({
		...department,
		color: ChartPalette.categorical(index),
	}));

	return (
		<LayerCard>
			<LayerCard.Secondary>By Department</LayerCard.Secondary>
			<LayerCard.Primary className="flex-1 gap-4">
				<Chart
					echarts={echarts}
					height={200}
					options={{
						tooltip: {
							trigger: "item",
							confine: true,
							valueFormatter: (value) =>
								`${numberFormat.format(Number(value))} ${unit}`,
						},
						series: [
							{
								type: "pie",
								radius: ["55%", "85%"],
								label: { show: false },
								data: items.map((item) => ({
									name: item.name,
									value: item.value,
									itemStyle: { color: item.color },
								})),
							},
						],
					}}
				/>
				<ul className="flex flex-col gap-2">
					{items.map((item) => (
						<li key={item.name} className="flex items-center gap-2">
							<span
								className="size-2.5 shrink-0 rounded-full"
								style={{ backgroundColor: item.color }}
							/>
							<Text size="sm">{item.name}</Text>
							<span className="ml-auto text-sm text-kumo-subtle tabular-nums">
								{percentFormat.format(total > 0 ? item.value / total : 0)}
							</span>
						</li>
					))}
				</ul>
			</LayerCard.Primary>
		</LayerCard>
	);
}
