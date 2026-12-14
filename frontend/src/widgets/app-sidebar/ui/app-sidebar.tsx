import { Sidebar, Text, useSidebar } from "@cloudflare/kumo";
import {
	FileTextIcon,
	LeafIcon,
	SquaresFourIcon,
	UploadSimpleIcon,
} from "@phosphor-icons/react";
import { useLocation } from "@tanstack/react-router";

const NAV_ITEMS = [
	{ label: "Overview", href: "/", icon: SquaresFourIcon },
	{ label: "Upload", href: "/upload", icon: UploadSimpleIcon },
	{ label: "Reports", href: "/reports", icon: FileTextIcon },
];

function isActive(pathname: string, href: string) {
	if (href === "/") {
		return pathname === "/" || pathname.startsWith("/metrics");
	}
	return pathname.startsWith(href);
}

export function AppSidebar() {
	const pathname = useLocation({ select: (location) => location.pathname });
	const { setOpenMobile } = useSidebar();

	return (
		<Sidebar>
			<Sidebar.Header>
				<div className="flex items-center gap-2 px-2 py-1">
					<LeafIcon weight="fill" className="size-6 text-kumo-success" />
					<Text variant="heading3" as="span">
						GreenTrack
					</Text>
				</div>
			</Sidebar.Header>

			<Sidebar.Content>
				<Sidebar.Group>
					<Sidebar.Menu>
						{NAV_ITEMS.map((item) => (
							<Sidebar.MenuButton
								key={item.href}
								href={item.href}
								icon={item.icon}
								active={isActive(pathname, item.href)}
								onClick={() => setOpenMobile(false)}
							>
								{item.label}
							</Sidebar.MenuButton>
						))}
					</Sidebar.Menu>
				</Sidebar.Group>
			</Sidebar.Content>

			<Sidebar.Footer className="h-auto py-3">
				<div className="flex items-center gap-3">
					<div className="flex size-10 items-center justify-center rounded-full bg-kumo-recessed text-base font-medium text-kumo-strong">
						SM
					</div>
					<div className="flex flex-col">
						<Text size="base">Stacy Miller</Text>
						<Text size="sm" variant="secondary">
							Editor
						</Text>
					</div>
				</div>
			</Sidebar.Footer>
		</Sidebar>
	);
}
