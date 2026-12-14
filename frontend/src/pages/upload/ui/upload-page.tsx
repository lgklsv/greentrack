import { Text } from "@cloudflare/kumo";
import { useState } from "react";
import { FileDropzone } from "#/shared/ui/file-dropzone";
import { RecentUploads } from "./recent-uploads";

export function UploadPage() {
	const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

	return (
		<div className="flex flex-col gap-6">
			<Text variant="heading" size="lg" as="h1">
				Data Upload
			</Text>

			<FileDropzone
				accept=".csv"
				title="Drop your CSV file here"
				onFilesSelected={setSelectedFiles}
			/>

			{selectedFiles.length > 0 && (
				<Text variant="secondary">
					Selected: {selectedFiles.map((file) => file.name).join(", ")}
				</Text>
			)}

			<RecentUploads />
		</div>
	);
}
