import { type DateRange, LayerCard, Table, Text } from "@cloudflare/kumo";
import { formatPeriod } from "#/shared/ui/period-picker";

const TOTALS = [
	{ label: "Total Electricity", value: 42580, unit: "kWh" },
	{ label: "Total Water", value: 1240, unit: "m³" },
	{ label: "Total Recycling", value: 3850, unit: "kg" },
];

const DEPARTMENTS = [
	{ name: "Engineering", electricity: 14820, water: 412, recycling: 1180 },
	{ name: "Computer Science", electricity: 11240, water: 268, recycling: 940 },
	{ name: "Library", electricity: 7360, water: 195, recycling: 760 },
	{ name: "Administration", electricity: 5410, water: 174, recycling: 520 },
	{ name: "Student Housing", electricity: 3750, water: 191, recycling: 450 },
];

const numberFormat = new Intl.NumberFormat("en-US");

type ReportPreviewProps = {
	period: DateRange | undefined;
};

export function ReportPreview({ period }: ReportPreviewProps) {
	return (
		<LayerCard>
			<LayerCard.Secondary className="flex items-center justify-between">
				<span>Preview</span>
				<span className="text-sm font-normal">{formatPeriod(period)}</span>
			</LayerCard.Secondary>
			<LayerCard.Primary className="p-0">
				<div className="grid grid-cols-1 divide-y divide-kumo-hairline border-b border-kumo-hairline sm:grid-cols-3 sm:divide-x sm:divide-y-0">
					{TOTALS.map((total) => (
						<div key={total.label} className="flex flex-col gap-1 p-4">
							<Text size="sm" variant="secondary">
								{total.label}
							</Text>
							<span className="text-2xl font-semibold text-kumo-default tabular-nums">
								{numberFormat.format(total.value)} {total.unit}
							</span>
						</div>
					))}
				</div>
				<div className="overflow-x-auto">
					<Table>
						<Table.Header>
							<Table.Row>
								<Table.Head>Department</Table.Head>
								<Table.Head className="text-right">
									Electricity (kWh)
								</Table.Head>
								<Table.Head className="text-right">Water (m³)</Table.Head>
								<Table.Head className="text-right">Recycling (kg)</Table.Head>
							</Table.Row>
						</Table.Header>
						<Table.Body>
							{DEPARTMENTS.map((department) => (
								<Table.Row key={department.name}>
									<Table.Cell>{department.name}</Table.Cell>
									<Table.Cell className="text-right tabular-nums">
										{numberFormat.format(department.electricity)}
									</Table.Cell>
									<Table.Cell className="text-right tabular-nums">
										{numberFormat.format(department.water)}
									</Table.Cell>
									<Table.Cell className="text-right tabular-nums">
										{numberFormat.format(department.recycling)}
									</Table.Cell>
								</Table.Row>
							))}
						</Table.Body>
					</Table>
				</div>
			</LayerCard.Primary>
		</LayerCard>
	);
}
