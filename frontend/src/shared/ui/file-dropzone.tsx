import { Button, cn, Text } from "@cloudflare/kumo";
import { FileCsvIcon } from "@phosphor-icons/react";
import { type DragEvent, type ReactNode, useRef, useState } from "react";

type FileDropzoneProps = {
	/** File extension to accept, e.g. ".csv". */
	accept: string;
	title: string;
	maxSizeMb: number;
	file: File | undefined;
	onFileSelected: (file: File) => void;
	disabled?: boolean;
	/** Rendered next to the browse button once a file is selected. */
	action?: ReactNode;
};

function formatSize(bytes: number) {
	return bytes < 1024 * 1024
		? `${Math.ceil(bytes / 1024)} KB`
		: `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export function FileDropzone({
	accept,
	title,
	maxSizeMb,
	file,
	onFileSelected,
	disabled = false,
	action,
}: FileDropzoneProps) {
	const inputRef = useRef<HTMLInputElement>(null);
	const [isDragging, setIsDragging] = useState(false);
	const [error, setError] = useState<string>();

	function validate(files: File[]) {
		if (files.length > 1) return "Select one file at a time.";
		if (!files[0].name.toLowerCase().endsWith(accept)) {
			return `Only ${accept} files are supported.`;
		}
		if (files[0].size > maxSizeMb * 1024 * 1024) {
			return `The file must be smaller than ${maxSizeMb} MB.`;
		}
	}

	function handleFiles(fileList: FileList | null) {
		const files = Array.from(fileList ?? []);
		if (disabled || files.length === 0) return;

		const nextError = validate(files);
		setError(nextError);
		if (!nextError) onFileSelected(files[0]);
	}

	function handleDragOver(event: DragEvent<HTMLElement>) {
		event.preventDefault();
		if (!disabled) setIsDragging(true);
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
				"flex flex-col items-center gap-4 rounded-lg border-2 border-dashed p-6 text-center transition-colors sm:flex-row sm:text-left",
				isDragging
					? "border-kumo-brand bg-kumo-tint"
					: "border-kumo-line bg-kumo-base",
			)}
		>
			<FileCsvIcon className="size-10 shrink-0 text-kumo-subtle" />
			<div className="min-w-0 flex-1 break-words">
				<Text variant="heading" as="p">
					{file ? file.name : title}
				</Text>
				{error ? (
					<Text variant="error">{error}</Text>
				) : (
					<Text variant="secondary">
						{file
							? formatSize(file.size)
							: `${accept} file, up to ${maxSizeMb} MB`}
					</Text>
				)}
			</div>
			<div className="flex shrink-0 flex-wrap justify-center gap-2">
				<Button
					variant="secondary"
					disabled={disabled}
					onClick={() => inputRef.current?.click()}
				>
					{file ? "Change File" : "Browse Files"}
				</Button>
				{file && action}
			</div>
			<input
				ref={inputRef}
				type="file"
				accept={accept}
				hidden
				onChange={(event) => {
					handleFiles(event.target.files);
					event.target.value = "";
				}}
			/>
		</section>
	);
}
