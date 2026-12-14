import { type DateRange, Text } from "@cloudflare/kumo";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { getDefaultPeriod, PeriodPicker } from "#/shared/ui/period-picker";

export function OverviewPage() {
	const [period, setPeriod] = useState<DateRange | undefined>(getDefaultPeriod);

	return (
		<div>
			<div className="flex flex-wrap items-center justify-between gap-4">
				<Text variant="heading" size="lg" as="h1">
					Sustainability Overview
				</Text>
				<PeriodPicker value={period} onChange={setPeriod} />
			</div>
			<div className="mt-4 flex gap-4">
				<Link to="/metrics/$metric" params={{ metric: "electricity" }}>
					Electricity
				</Link>
				<Link to="/metrics/$metric" params={{ metric: "water" }}>
					Water
				</Link>
				<Link to="/metrics/$metric" params={{ metric: "recycling" }}>
					Recycling
				</Link>
			</div>
		</div>
	);
}
