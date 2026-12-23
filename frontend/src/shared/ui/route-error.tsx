import { type ErrorComponentProps, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { getErrorMessage } from "#/shared/api/error-message";
import { LoadError } from "./load-error";

export function RouteError({ error }: Pick<ErrorComponentProps, "error">) {
	const router = useRouter();
	const [isRetrying, setIsRetrying] = useState(false);

	async function handleRetry() {
		setIsRetrying(true);
		await router.invalidate();
		setIsRetrying(false);
	}

	return (
		<LoadError
			title="Could not load data"
			message={getErrorMessage(error)}
			isRetrying={isRetrying}
			onRetry={handleRetry}
		/>
	);
}
