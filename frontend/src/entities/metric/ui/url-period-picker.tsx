import { useLocation, useNavigate } from "@tanstack/react-router";
import { parseCalendarDate } from "#/shared/lib/calendar-date";
import { PeriodPicker } from "#/shared/ui/period-picker";
import {
	getSummaryParams,
	toSummaryParams,
	validatePeriodSearch,
} from "../model/period-search";

/** Period picker that keeps the selected period in the URL. */
export function UrlPeriodPicker() {
	const navigate = useNavigate();
	// useLocation updates as soon as navigation starts, useSearch only after the loader.
	const search = useLocation({ select: (location) => location.search });
	const { from, to } = getSummaryParams(validatePeriodSearch(search));

	return (
		<PeriodPicker
			value={{ from: parseCalendarDate(from), to: parseCalendarDate(to) }}
			onChange={(period) =>
				navigate({ to: ".", search: toSummaryParams(period), replace: true })
			}
		/>
	);
}
