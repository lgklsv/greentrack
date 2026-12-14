import { createFileRoute, Link, notFound } from "@tanstack/react-router";

const METRICS = ["electricity", "water", "recycling"] as const;

export const Route = createFileRoute("/_app/metrics/$metric")({
	beforeLoad: ({ params }) => {
		if (!(METRICS as readonly string[]).includes(params.metric)) {
			throw notFound();
		}
	},
	component: MetricPage,
});

function MetricPage() {
	const { metric } = Route.useParams();

	return (
		<div>
			<Link to="/">← Back</Link>
			<h1 className="mt-2 text-2xl font-bold capitalize">{metric}</h1>
		</div>
	);
}
