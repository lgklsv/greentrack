import { isHTTPError, isNetworkError, isTimeoutError } from "ky";
import type { ErrorModel } from "./generated/greentrack.schemas";

export function getErrorMessage(error: unknown) {
	if (isNetworkError(error) || isTimeoutError(error)) {
		return "Could not reach the server. Check your connection and try again.";
	}
	if (isHTTPError<ErrorModel>(error)) {
		const { status } = error.response;
		if (status === 413) return "The file is too large.";
		if (status < 500 && typeof error.data === "object" && error.data.detail) {
			return error.data.detail;
		}
	}
	return "Something went wrong. Try again later.";
}
