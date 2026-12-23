import { Banner, Button } from "@cloudflare/kumo";
import { WarningCircleIcon } from "@phosphor-icons/react";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { getErrorMessage } from "#/shared/api/error-message";
import {
	getListUploadsQueryKey,
	getSummaryQueryKey,
	useUploadCsv,
} from "#/shared/api/generated/greentrack";
import { FileDropzone } from "#/shared/ui/file-dropzone";
import { PageHeader } from "#/shared/ui/page-header";
import { RecentUploads } from "./recent-uploads";
import { UploadResult } from "./upload-result";

export function UploadPage() {
	const [file, setFile] = useState<File>();
	const queryClient = useQueryClient();
	const upload = useUploadCsv({
		// Large files can take longer than ky's default 10 seconds.
		request: { timeout: 120_000 },
		mutation: {
			onSuccess: () => {
				setFile(undefined);
				queryClient.invalidateQueries({ queryKey: getListUploadsQueryKey() });
				queryClient.invalidateQueries({ queryKey: getSummaryQueryKey() });
			},
		},
	});

	function handleFileSelected(nextFile: File) {
		upload.reset();
		setFile(nextFile);
	}

	return (
		<div className="flex flex-col gap-6">
			<PageHeader title="Data Upload" />

			<FileDropzone
				accept=".csv"
				title="Drop your CSV file here"
				maxSizeMb={5}
				file={file}
				onFileSelected={handleFileSelected}
				disabled={upload.isPending}
				action={
					<Button
						variant="primary"
						loading={upload.isPending}
						onClick={() => file && upload.mutate({ data: { file } })}
					>
						Upload
					</Button>
				}
			/>

			{upload.isError && (
				<Banner
					variant="error"
					icon={<WarningCircleIcon weight="fill" />}
					title="Upload failed"
					description={getErrorMessage(upload.error)}
				/>
			)}
			{upload.isSuccess && <UploadResult result={upload.data} />}

			<RecentUploads />
		</div>
	);
}
