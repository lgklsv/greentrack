import { Button, Empty } from "@cloudflare/kumo";

type LoadErrorProps = {
	title: string;
	message: string;
	isRetrying: boolean;
	onRetry: () => void;
	className?: string;
};

export function LoadError({
	title,
	message,
	isRetrying,
	onRetry,
	className,
}: LoadErrorProps) {
	return (
		<Empty
			size="sm"
			className={className}
			title={title}
			description={message}
			contents={
				<Button loading={isRetrying} onClick={onRetry}>
					Try Again
				</Button>
			}
		/>
	);
}
