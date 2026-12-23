import { Outlet } from "@tanstack/react-router";
import { UrlPeriodPicker } from "#/entities/metric/ui/url-period-picker";
import { PageHeader } from "#/shared/ui/page-header";

export function OverviewLayout() {
	return (
		<div className="flex flex-col gap-6">
			<PageHeader
				title="Sustainability Overview"
				actions={<UrlPeriodPicker />}
			/>
			<Outlet />
		</div>
	);
}
