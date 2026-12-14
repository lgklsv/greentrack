import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/upload")({
	component: UploadPage,
});

function UploadPage() {
	return <h1 className="text-2xl font-bold">Data Upload</h1>;
}
