import { Sidebar, useSidebar } from "@cloudflare/kumo";
import { Outlet } from "@tanstack/react-router";
import { AppSidebar } from "#/widgets/app-sidebar/ui/app-sidebar";

export function AppLayout() {
	return (
		<Sidebar.Provider collapsible="offcanvas" className="h-svh">
			<AppSidebar />
			<div className="flex min-w-0 flex-1 flex-col overflow-y-auto bg-kumo-canvas">
				<MobileTopBar />
				<main className="flex-1 p-4 md:p-8">
					<div className="mx-auto w-full max-w-7xl">
						<Outlet />
					</div>
				</main>
			</div>
		</Sidebar.Provider>
	);
}

function MobileTopBar() {
	const { isMobile } = useSidebar();
	if (!isMobile) return null;

	return (
		<div className="sticky top-0 flex items-center border-b border-kumo-line bg-kumo-canvas px-2 py-2">
			<Sidebar.Trigger />
		</div>
	);
}
