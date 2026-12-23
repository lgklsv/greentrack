import ky, {
	type HTTPError,
	type NetworkError,
	type Options,
	type TimeoutError,
} from "ky";

const api = ky.create({
	baseUrl: import.meta.env.VITE_API_URL,
	// TanStack Query already retries failed queries.
	retry: 0,
});

export function httpClient<T>(url: string, options: Options): Promise<T> {
	return api(url, options).json<T>();
}

export type ErrorType<T> = HTTPError<T> | NetworkError | TimeoutError;
