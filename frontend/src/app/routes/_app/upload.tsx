import { createFileRoute } from "@tanstack/react-router";
import { UploadPage } from "#/pages/upload/ui/upload-page";

export const Route = createFileRoute("/_app/upload")({
	component: UploadPage,
});
