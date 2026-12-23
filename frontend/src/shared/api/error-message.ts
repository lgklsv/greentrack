import { isHTTPError } from "ky";
import type { ErrorModel } from "./generated/greentrack.schemas";
import type { ErrorType } from "./http-client";

export function getErrorMessage(error: ErrorType<ErrorModel>) {
	if (!isHTTPError<ErrorModel>(error)) {
		return "Could not reach the server. Check your connection and try again.";
	}
	if (error.response.status === 413) return "The file is too large.";

	const detail = typeof error.data === "object" ? error.data.detail : undefined;
	if (error.response.status >= 500 || !detail) {
		return "Something went wrong on the server. Try again later.";
	}
	return detail;
}
