import { Banner, LayerCard, Table, Text } from "@cloudflare/kumo";
import {
	CheckCircleIcon,
	WarningCircleIcon,
	WarningIcon,
} from "@phosphor-icons/react";
import type { CreateUploadOutputBody } from "#/shared/api/generated/greentrack.schemas";

const MAX_VISIBLE_ERRORS = 10;

const BANNERS = {
	completed: {
		variant: "default",
		title: "Upload completed",
		icon: <CheckCircleIcon weight="fill" />,
	},
	partial: {
		variant: "alert",
		title: "Upload partially completed",
		icon: <WarningIcon weight="fill" />,
	},
	failed: {
		variant: "error",
		title: "Upload failed",
		icon: <WarningCircleIcon weight="fill" />,
	},
} as const;

const numberFormat = new Intl.NumberFormat("en-US");

function count(value: number, noun: string) {
	return `${numberFormat.format(value)} ${noun}${value === 1 ? "" : "s"}`;
}

function getDescription({ upload, errors, skipped }: CreateUploadOutputBody) {
	// With no rows read, the only error is about the file itself.
	if (upload.rowsTotal === 0) {
		return errors[0]?.message ?? "The file has no data rows.";
	}

	const parts = [`${count(upload.recordsImported, "record")} imported`];
	if (upload.rowsRejected > 0) {
		parts.push(
			`${numberFormat.format(upload.rowsRejected)} of ${count(upload.rowsTotal, "row")} rejected`,
		);
	}
	if (skipped > 0) parts.push(`${count(skipped, "duplicate")} skipped`);
	return parts.join(", ");
}

export function UploadResult({ result }: { result: CreateUploadOutputBody }) {
	const { upload, errors } = result;
	const hiddenErrors = errors.length - MAX_VISIBLE_ERRORS;

	return (
		<div className="flex flex-col gap-4">
			<Banner
				{...BANNERS[upload.status]}
				description={
					<span className="block first-letter:uppercase">
						{getDescription(result)}
					</span>
				}
			/>

			{upload.rowsTotal > 0 && errors.length > 0 && (
				<LayerCard>
					<LayerCard.Secondary>Rejected Rows</LayerCard.Secondary>
					<LayerCard.Primary className="overflow-x-auto p-0">
						<Table>
							<Table.Header>
								<Table.Row>
									<Table.Head>Line</Table.Head>
									<Table.Head className="w-full">Problem</Table.Head>
								</Table.Row>
							</Table.Header>
							<Table.Body>
								{errors.slice(0, MAX_VISIBLE_ERRORS).map((error) => (
									<Table.Row key={error.line}>
										<Table.Cell className="tabular-nums">
											{error.line}
										</Table.Cell>
										<Table.Cell className="first-letter:uppercase">
											{error.message}
										</Table.Cell>
									</Table.Row>
								))}
							</Table.Body>
						</Table>
						{hiddenErrors > 0 && (
							<div className="border-t border-kumo-hairline p-3">
								<Text variant="secondary">
									And {count(hiddenErrors, "more row")} rejected
								</Text>
							</div>
						)}
					</LayerCard.Primary>
				</LayerCard>
			)}
		</div>
	);
}
