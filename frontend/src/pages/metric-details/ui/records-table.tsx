import { Button, LayerCard, Pagination, Table } from "@cloudflare/kumo";
import { DownloadSimpleIcon } from "@phosphor-icons/react";
import { useState } from "react";

type RecordsTableProps = {
	label: string;
	unit: string;
	departments: { name: string; value: number }[];
};

const PER_PAGE = 10;

const numberFormat = new Intl.NumberFormat("en-US", {
	maximumFractionDigits: 1,
});
const dateFormat = new Intl.DateTimeFormat("en-US", {
	month: "short",
	day: "numeric",
	year: "numeric",
});

function mockRecords(departments: { name: string; value: number }[]) {
	return Array.from({ length: 30 }, (_, index) => 30 - index).flatMap((day) =>
		departments.map((department, departmentIndex) => {
			const wave = Math.sin(day * 1.7 + departmentIndex) * 0.15;
			const value = (department.value / 30) * (1 + wave);
			return {
				id: `${day}-${department.name}`,
				date: new Date(2026, 10, day),
				department: department.name,
				value: Math.round(value * 10) / 10,
			};
		}),
	);
}

export function RecordsTable({ label, unit, departments }: RecordsTableProps) {
	const [page, setPage] = useState(1);
	const records = mockRecords(departments);
	const pageRecords = records.slice((page - 1) * PER_PAGE, page * PER_PAGE);

	return (
		<LayerCard>
			<LayerCard.Secondary className="flex items-center justify-between">
				<span>{label} Records</span>
				<Button variant="outline" size="sm" icon={DownloadSimpleIcon}>
					Export CSV
				</Button>
			</LayerCard.Secondary>
			<LayerCard.Primary className="p-0">
				<div className="overflow-x-auto">
					<Table>
						<Table.Header>
							<Table.Row>
								<Table.Head>Date</Table.Head>
								<Table.Head>Department</Table.Head>
								<Table.Head className="text-right">
									Consumption ({unit})
								</Table.Head>
							</Table.Row>
						</Table.Header>
						<Table.Body>
							{pageRecords.map((record) => (
								<Table.Row key={record.id}>
									<Table.Cell>{dateFormat.format(record.date)}</Table.Cell>
									<Table.Cell>{record.department}</Table.Cell>
									<Table.Cell className="text-right tabular-nums">
										{numberFormat.format(record.value)}
									</Table.Cell>
								</Table.Row>
							))}
						</Table.Body>
					</Table>
				</div>
				<div className="border-t border-kumo-hairline p-3">
					<Pagination
						page={page}
						setPage={setPage}
						perPage={PER_PAGE}
						totalCount={records.length}
					/>
				</div>
			</LayerCard.Primary>
		</LayerCard>
	);
}
