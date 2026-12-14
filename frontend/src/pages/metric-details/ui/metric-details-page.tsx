import { Link, useParams } from "@tanstack/react-router";

export function MetricDetailsPage() {
	const { metric } = useParams({ from: "/_app/metrics/$metric" });

	return (
		<div>
			<Link to="/">← Back</Link>
			<h1 className="mt-2 text-2xl font-bold capitalize">{metric}</h1>
		</div>
	);
}
