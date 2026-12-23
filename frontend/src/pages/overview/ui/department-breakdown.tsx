import { LayerCard, Table } from "@cloudflare/kumo";
import { METRIC_LABELS } from "#/entities/metric/model/metric-labels";
import type { Metric } from "#/shared/api/generated/greentrack.schemas";

const numberFormat = new Intl.NumberFormat("en-US", {
	maximumFractionDigits: 1,
});

function getDepartmentNames(metrics: Metric[]) {
	const names = metrics.flatMap((metric) =>
		metric.departments.map((department) => department.name),
	);
	return [...new Set(names)].sort();
}

export function DepartmentBreakdown({ metrics }: { metrics: Metric[] }) {
	return (
		<LayerCard>
			<LayerCard.Secondary>Department Breakdown</LayerCard.Secondary>
			<LayerCard.Primary className="overflow-x-auto p-0">
				<Table>
					<Table.Header>
						<Table.Row>
							<Table.Head>Department</Table.Head>
							{metrics.map((metric) => (
								<Table.Head key={metric.name} className="text-right">
									{METRIC_LABELS[metric.name]} ({metric.unit})
								</Table.Head>
							))}
						</Table.Row>
					</Table.Header>
					<Table.Body>
						{getDepartmentNames(metrics).map((name) => (
							<Table.Row key={name}>
								<Table.Cell>{name}</Table.Cell>
								{metrics.map((metric) => {
									const department = metric.departments.find(
										(item) => item.name === name,
									);
									return (
										<Table.Cell
											key={metric.name}
											className="text-right tabular-nums"
										>
											{department ? numberFormat.format(department.value) : "—"}
										</Table.Cell>
									);
								})}
							</Table.Row>
						))}
					</Table.Body>
				</Table>
			</LayerCard.Primary>
		</LayerCard>
	);
}
