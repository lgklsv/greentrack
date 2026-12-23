import type { DateRange } from "@cloudflare/kumo";
import type { SummaryParams } from "#/shared/api/generated/greentrack.schemas";
import {
	formatCalendarDate,
	parseCalendarDate,
} from "#/shared/lib/calendar-date";
import { getDefaultPeriod } from "#/shared/ui/period-picker";

type PeriodSearch = Partial<SummaryParams>;

function isCalendarDate(value: unknown): value is string {
	if (typeof value !== "string") return false;
	const date = parseCalendarDate(value);
	return !Number.isNaN(date.getTime()) && formatCalendarDate(date) === value;
}

export function validatePeriodSearch(
	search: Record<string, unknown>,
): PeriodSearch {
	const { from, to } = search;
	return isCalendarDate(from) && isCalendarDate(to) && from <= to
		? { from, to }
		: {};
}

export function toSummaryParams(period: DateRange | undefined): SummaryParams {
	const { from, to } = period?.from ? period : getDefaultPeriod();
	const start = from ?? new Date();
	return {
		from: formatCalendarDate(start),
		to: formatCalendarDate(to ?? start),
	};
}

export function getSummaryParams({ from, to }: PeriodSearch): SummaryParams {
	return from && to ? { from, to } : toSummaryParams(undefined);
}
