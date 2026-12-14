import { Text } from "@cloudflare/kumo";
import type { ReactNode } from "react";

type PageHeaderProps = {
	title: ReactNode;
	/** Rendered before the title, e.g. a back button. */
	leading?: ReactNode;
	/** Rendered on the right side, e.g. a period picker. */
	actions?: ReactNode;
};

export function PageHeader({ title, leading, actions }: PageHeaderProps) {
	return (
		// min-h-9 matches Kumo's base button height so headers with and without controls line up.
		<div className="flex min-h-9 flex-wrap items-center justify-between gap-4">
			<div className="flex items-center gap-3">
				{leading}
				<Text variant="heading" size="lg" as="h1">
					{title}
				</Text>
			</div>
			{actions}
		</div>
	);
}
