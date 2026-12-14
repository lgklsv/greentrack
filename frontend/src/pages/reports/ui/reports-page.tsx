import { Button, type DateRange, Field, Select } from "@cloudflare/kumo";
import { DownloadSimpleIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { PageHeader } from "#/shared/ui/page-header";
import { getDefaultPeriod, PeriodPicker } from "#/shared/ui/period-picker";
import { ReportPreview } from "./report-preview";

type ReportFormat = "pdf" | "csv";

const FORMAT_ITEMS: Record<ReportFormat, string> = {
	pdf: "PDF",
	csv: "CSV",
};

export function ReportsPage() {
	const [period, setPeriod] = useState<DateRange | undefined>(getDefaultPeriod);
	const [format, setFormat] = useState<ReportFormat>("pdf");

	return (
		<div className="flex flex-col gap-6">
			<PageHeader title="Reports" />

			<div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-[1fr_1fr_auto]">
				<Field label="Reporting Period">
					<PeriodPicker
						value={period}
						onChange={setPeriod}
						className="w-full justify-start"
					/>
				</Field>
				<Select
					label="Report Format"
					className="w-full"
					value={format}
					onValueChange={(value) =>
						setFormat((value as ReportFormat) ?? format)
					}
					items={FORMAT_ITEMS}
				/>
				<Button variant="primary" icon={DownloadSimpleIcon}>
					Download
				</Button>
			</div>

			<ReportPreview period={period} />
		</div>
	);
}
