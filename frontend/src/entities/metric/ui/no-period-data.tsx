import { Empty, LinkButton } from "@cloudflare/kumo";

export function NoPeriodData({ title }: { title: string }) {
	return (
		<Empty
			title={title}
			description="Select another period or upload a CSV file."
			contents={
				<LinkButton href="/upload" variant="primary">
					Upload Data
				</LinkButton>
			}
		/>
	);
}
