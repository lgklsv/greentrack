import { LayerCard, Table } from "@cloudflare/kumo";

const DEPARTMENTS = [
	{ name: "Engineering", electricity: 14820, water: 412, recycling: 1180 },
	{ name: "Computer Science", electricity: 11240, water: 268, recycling: 940 },
	{ name: "Library", electricity: 7360, water: 195, recycling: 760 },
	{ name: "Administration", electricity: 5410, water: 174, recycling: 520 },
	{ name: "Student Housing", electricity: 3750, water: 191, recycling: 450 },
];

const numberFormat = new Intl.NumberFormat("en-US");

export function DepartmentBreakdown() {
	return (
		<LayerCard>
			<LayerCard.Secondary>Department Breakdown</LayerCard.Secondary>
			<LayerCard.Primary className="overflow-x-auto p-0">
				<Table>
					<Table.Header>
						<Table.Row>
							<Table.Head>Department</Table.Head>
							<Table.Head className="text-right">Electricity (kWh)</Table.Head>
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
			</LayerCard.Primary>
		</LayerCard>
	);
}
