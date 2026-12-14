import { Badge, type BadgeVariant, LayerCard, Table } from "@cloudflare/kumo";

type UploadStatus = "completed" | "partial" | "failed";

const STATUS_BADGES: Record<
	UploadStatus,
	{ label: string; variant: BadgeVariant }
> = {
	completed: { label: "Completed", variant: "success" },
	partial: { label: "Partial", variant: "warning" },
	failed: { label: "Failed", variant: "error" },
};

const UPLOADS: {
	id: number;
	fileName: string;
	uploadedAt: Date;
	records: number;
	status: UploadStatus;
}[] = [
	{
		id: 5,
		fileName: "recycling-nov.csv",
		uploadedAt: new Date(2026, 11, 3, 9, 30),
		records: 210,
		status: "completed",
	},
	{
		id: 4,
		fileName: "water-nov.csv",
		uploadedAt: new Date(2026, 11, 3, 9, 15),
		records: 198,
		status: "partial",
	},
	{
		id: 3,
		fileName: "electricity-nov.csv",
		uploadedAt: new Date(2026, 11, 3, 9, 0),
		records: 210,
		status: "completed",
	},
	{
		id: 2,
		fileName: "electricity-nov-draft.csv",
		uploadedAt: new Date(2026, 11, 2, 16, 42),
		records: 0,
		status: "failed",
	},
	{
		id: 1,
		fileName: "recycling-oct.csv",
		uploadedAt: new Date(2026, 10, 4, 11, 5),
		records: 217,
		status: "completed",
	},
];

const numberFormat = new Intl.NumberFormat("en-US");
const dateTimeFormat = new Intl.DateTimeFormat("en-US", {
	month: "short",
	day: "numeric",
	year: "numeric",
	hour: "numeric",
	minute: "2-digit",
});

export function RecentUploads() {
	return (
		<LayerCard>
			<LayerCard.Secondary>Recent Uploads</LayerCard.Secondary>
			<LayerCard.Primary className="overflow-x-auto p-0">
				<Table>
					<Table.Header>
						<Table.Row>
							<Table.Head>File Name</Table.Head>
							<Table.Head>Uploaded At</Table.Head>
							<Table.Head className="text-right">Records</Table.Head>
							<Table.Head>Status</Table.Head>
						</Table.Row>
					</Table.Header>
					<Table.Body>
						{UPLOADS.map((upload) => {
							const badge = STATUS_BADGES[upload.status];
							return (
								<Table.Row key={upload.id}>
									<Table.Cell>{upload.fileName}</Table.Cell>
									<Table.Cell>
										{dateTimeFormat.format(upload.uploadedAt)}
									</Table.Cell>
									<Table.Cell className="text-right tabular-nums">
										{numberFormat.format(upload.records)}
									</Table.Cell>
									<Table.Cell>
										<Badge variant={badge.variant}>{badge.label}</Badge>
									</Table.Cell>
								</Table.Row>
							);
						})}
					</Table.Body>
				</Table>
			</LayerCard.Primary>
		</LayerCard>
	);
}
