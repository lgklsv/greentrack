import { Button, cn, Text } from "@cloudflare/kumo";
import { FileCsvIcon } from "@phosphor-icons/react";
import { type DragEvent, useRef, useState } from "react";

type FileDropzoneProps = {
	/** File extension to accept, e.g. ".csv". */
	accept: string;
	title: string;
	onFilesSelected: (files: File[]) => void;
};

export function FileDropzone({
	accept,
	title,
	onFilesSelected,
}: FileDropzoneProps) {
	const inputRef = useRef<HTMLInputElement>(null);
	const [isDragging, setIsDragging] = useState(false);
	const [error, setError] = useState<string>();

	function handleFiles(fileList: FileList | null) {
		const files = Array.from(fileList ?? []);
		const accepted = files.filter((file) =>
			file.name.toLowerCase().endsWith(accept),
		);

		setError(
			accepted.length < files.length
				? `Only ${accept} files are supported.`
				: undefined,
		);
		if (accepted.length > 0) onFilesSelected(accepted);
	}

	function handleDragOver(event: DragEvent<HTMLElement>) {
		event.preventDefault();
		setIsDragging(true);
	}

	function handleDragLeave(event: DragEvent<HTMLElement>) {
		// dragleave also fires when moving over child elements; ignore those.
		if (event.currentTarget.contains(event.relatedTarget as Node)) return;
		setIsDragging(false);
	}

	function handleDrop(event: DragEvent<HTMLElement>) {
		event.preventDefault();
		setIsDragging(false);
		handleFiles(event.dataTransfer.files);
	}

	return (
		<section
			aria-label={title}
			onDragOver={handleDragOver}
			onDragLeave={handleDragLeave}
			onDrop={handleDrop}
			className={cn(
				"flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed px-6 py-16 text-center transition-colors",
				isDragging
					? "border-kumo-brand bg-kumo-tint"
					: "border-kumo-line bg-kumo-base",
			)}
		>
			<FileCsvIcon className="size-10 text-kumo-subtle" />
			<Text variant="heading" as="p">
				{title}
			</Text>
			<Text variant="secondary">or</Text>
			<Button variant="secondary" onClick={() => inputRef.current?.click()}>
				Browse Files
			</Button>
			{error && <Text variant="error">{error}</Text>}
			<input
				ref={inputRef}
				type="file"
				accept={accept}
				multiple
				hidden
				onChange={(event) => {
					handleFiles(event.target.files);
					event.target.value = "";
				}}
			/>
		</section>
	);
}
