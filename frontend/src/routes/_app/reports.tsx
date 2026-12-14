import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/reports")({
	component: ReportsPage,
});

function ReportsPage() {
	return <h1 className="text-2xl font-bold">Reports</h1>;
}
