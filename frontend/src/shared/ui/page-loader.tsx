import { Loader } from "@cloudflare/kumo";

export function PageLoader() {
	return (
		<div className="flex justify-center py-24">
			<Loader size="lg" />
		</div>
	);
}
