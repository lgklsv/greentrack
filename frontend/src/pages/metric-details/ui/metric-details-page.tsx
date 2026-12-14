import { type DateRange, LinkButton, Text } from "@cloudflare/kumo";
import { ArrowLeftIcon } from "@phosphor-icons/react";
import { useParams } from "@tanstack/react-router";
import { useState } from "react";
import { getDefaultPeriod, PeriodPicker } from "#/shared/ui/period-picker";

const METRIC_LABELS: Record<string, string> = {
	electricity: "Electricity",
	water: "Water",
	recycling: "Recycling",
};

export function MetricDetailsPage() {
	const { metric } = useParams({ from: "/_app/metrics/$metric" });
	const [period, setPeriod] = useState<DateRange | undefined>(getDefaultPeriod);

	return (
		<div className="flex flex-col gap-6">
			<div className="flex flex-wrap items-center justify-between gap-4">
				<div className="flex items-center gap-3">
					<LinkButton
						href="/"
						variant="outline"
						shape="square"
						icon={ArrowLeftIcon}
						aria-label="Back to overview"
					/>
					<Text variant="heading" size="lg" as="h1">
						{METRIC_LABELS[metric]}
					</Text>
				</div>
				<PeriodPicker value={period} onChange={setPeriod} />
			</div>
		</div>
	);
}
