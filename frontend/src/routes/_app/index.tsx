import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/")({
	component: OverviewPage,
});

function OverviewPage() {
	return (
		<div>
			<h1 className="text-2xl font-bold">Sustainability Overview</h1>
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
