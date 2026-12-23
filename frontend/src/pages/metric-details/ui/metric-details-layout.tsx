import { LinkButton } from "@cloudflare/kumo";
import { ArrowLeftIcon } from "@phosphor-icons/react";
import { Outlet, useParams } from "@tanstack/react-router";
import { METRIC_LABELS } from "#/entities/metric/model/metric-labels";
import { UrlPeriodPicker } from "#/entities/metric/ui/url-period-picker";
import type { MetricName } from "#/shared/api/generated/greentrack.schemas";
import { PageHeader } from "#/shared/ui/page-header";

export function MetricDetailsLayout() {
	const { metric } = useParams({ from: "/_app/metrics/$metric" });

	return (
		<div className="flex flex-col gap-6">
			<PageHeader
				title={METRIC_LABELS[metric as MetricName]}
				leading={
					<LinkButton
						href="/"
						variant="outline"
						shape="square"
						icon={ArrowLeftIcon}
						aria-label="Back to overview"
					/>
				}
				actions={<UrlPeriodPicker />}
			/>
			<Outlet />
		</div>
	);
}
