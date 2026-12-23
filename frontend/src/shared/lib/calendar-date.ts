// Calendar dates are parsed and formatted in local time: new Date("2026-12-01")
// would be midnight UTC, which is the previous day in US time zones.
export function parseCalendarDate(value: string) {
	return new Date(`${value}T00:00:00`);
}

export function formatCalendarDate(date: Date) {
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const day = String(date.getDate()).padStart(2, "0");
	return `${date.getFullYear()}-${month}-${day}`;
}
