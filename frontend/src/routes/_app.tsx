import { createFileRoute, Link, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/_app")({
	component: AppLayout,
});

function AppLayout() {
	return (
		<div className="flex min-h-screen">
			<nav className="flex w-48 flex-col gap-2 border-r p-4">
				<Link to="/">Overview</Link>
				<Link to="/upload">Upload</Link>
				<Link to="/reports">Reports</Link>
			</nav>
			<main className="flex-1 p-8">
				<Outlet />
			</main>
		</div>
	);
}
