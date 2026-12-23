import {
	Badge,
	type BadgeVariant,
	Button,
	cn,
	Empty,
	LayerCard,
	Loader,
	Table,
} from "@cloudflare/kumo";
import { getErrorMessage } from "#/shared/api/error-message";
import { useListUploads } from "#/shared/api/generated/greentrack";
import type {
	Upload,
	UploadStatus,
} from "#/shared/api/generated/greentrack.schemas";

const STATUS_BADGES: Record<
	UploadStatus,
	{ label: string; variant: BadgeVariant }
> = {
	completed: { label: "Completed", variant: "success" },
	partial: { label: "Partial", variant: "warning" },
	failed: { label: "Failed", variant: "error" },
};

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
				<RecentUploadsContent />
			</LayerCard.Primary>
		</LayerCard>
	);
}

function RecentUploadsContent() {
	const { data, error, isPending, isFetching, refetch } = useListUploads({
		limit: 10,
	});

	if (isPending) {
		return (
			<div className="flex justify-center py-12">
				<Loader />
			</div>
		);
	}
	if (!data) {
		return (
			<Empty
				size="sm"
				className="rounded-none border-none bg-transparent"
				title="Could not load uploads"
				description={getErrorMessage(error)}
				contents={
					<Button loading={isFetching} onClick={() => refetch()}>
						Try Again
					</Button>
				}
			/>
		);
	}
	if (data.uploads.length === 0) {
		return (
			<Empty
				size="sm"
				className="rounded-none border-none bg-transparent"
				title="No uploads yet"
				description="Files you upload will appear here."
			/>
		);
	}
	return <UploadsTable uploads={data.uploads} />;
}

function UploadsTable({ uploads }: { uploads: Upload[] }) {
	return (
		<Table>
			<Table.Header>
				<Table.Row>
					<Table.Head>File Name</Table.Head>
					<Table.Head>Uploaded At</Table.Head>
					<Table.Head className="text-right">Total Rows</Table.Head>
					<Table.Head className="text-right">Rejected Rows</Table.Head>
					<Table.Head className="text-right">Imported Records</Table.Head>
					<Table.Head>Status</Table.Head>
				</Table.Row>
			</Table.Header>
			<Table.Body>
				{uploads.map((upload) => {
					const badge = STATUS_BADGES[upload.status];
					return (
						<Table.Row key={upload.id}>
							<Table.Cell>{upload.fileName}</Table.Cell>
							<Table.Cell>
								{dateTimeFormat.format(new Date(upload.uploadedAt))}
							</Table.Cell>
							<Table.Cell className="text-right tabular-nums">
								{numberFormat.format(upload.rowsTotal)}
							</Table.Cell>
							<Table.Cell
								className={cn(
									"text-right tabular-nums",
									upload.rowsRejected > 0 && "text-kumo-danger",
								)}
							>
								{numberFormat.format(upload.rowsRejected)}
							</Table.Cell>
							<Table.Cell className="text-right tabular-nums">
								{numberFormat.format(upload.recordsImported)}
							</Table.Cell>
							<Table.Cell>
								<Badge variant={badge.variant}>{badge.label}</Badge>
							</Table.Cell>
						</Table.Row>
					);
				})}
			</Table.Body>
		</Table>
	);
}
