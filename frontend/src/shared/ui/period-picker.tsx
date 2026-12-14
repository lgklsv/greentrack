import {
	Button,
	cn,
	DatePicker,
	type DateRange,
	Popover,
} from "@cloudflare/kumo";
import { CalendarDotsIcon } from "@phosphor-icons/react";
import { useState } from "react";

type Preset = {
	label: string;
	getRange: (today: Date) => DateRange;
};

const PRESETS: Preset[] = [
	{
		label: "This month",
		getRange: (today) => ({
			from: new Date(today.getFullYear(), today.getMonth(), 1),
			to: today,
		}),
	},
	{
		label: "Last month",
		getRange: (today) => ({
			from: new Date(today.getFullYear(), today.getMonth() - 1, 1),
			to: new Date(today.getFullYear(), today.getMonth(), 0),
		}),
	},
	{
		label: "Last 3 months",
		getRange: (today) => ({
			from: new Date(today.getFullYear(), today.getMonth() - 3, 1),
			to: new Date(today.getFullYear(), today.getMonth(), 0),
		}),
	},
	{
		label: "This year",
		getRange: (today) => ({
			from: new Date(today.getFullYear(), 0, 1),
			to: today,
		}),
	},
	{
		label: "Last year",
		getRange: (today) => ({
			from: new Date(today.getFullYear() - 1, 0, 1),
			to: new Date(today.getFullYear() - 1, 11, 31),
		}),
	},
];

const dateFormat = new Intl.DateTimeFormat("en-US", {
	month: "short",
	day: "numeric",
	year: "numeric",
});

function startOfToday() {
	const now = new Date();
	return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function isSameDay(a?: Date, b?: Date) {
	return a?.toDateString() === b?.toDateString();
}

function findActivePreset(range: DateRange | undefined) {
	const today = startOfToday();
	return PRESETS.find((preset) => {
		const presetRange = preset.getRange(today);
		return (
			isSameDay(range?.from, presetRange.from) &&
			isSameDay(range?.to, presetRange.to)
		);
	});
}

export function formatPeriod(range: DateRange | undefined) {
	if (!range?.from) return "Select period";
	if (!range.to) return dateFormat.format(range.from);
	return dateFormat.formatRange(range.from, range.to);
}

export function getDefaultPeriod() {
	return PRESETS[1].getRange(startOfToday());
}

type PeriodPickerProps = {
	value: DateRange | undefined;
	onChange: (range: DateRange | undefined) => void;
	className?: string;
};

export function PeriodPicker({
	value,
	onChange,
	className,
}: PeriodPickerProps) {
	const [month, setMonth] = useState(value?.from ?? startOfToday());
	const activePreset = findActivePreset(value);

	function selectPreset(preset: Preset) {
		const range = preset.getRange(startOfToday());
		onChange(range);
		if (range.from) setMonth(range.from);
	}

	return (
		<Popover>
			<Popover.Trigger
				render={
					<Button
						variant="outline"
						icon={CalendarDotsIcon}
						className={className}
					/>
				}
			>
				{activePreset?.label ?? formatPeriod(value)}
			</Popover.Trigger>
			<Popover.Content className="p-0">
				<div className="flex">
					<div className="flex flex-col gap-1 border-r border-kumo-hairline p-2 text-sm">
						{PRESETS.map((preset) => (
							<button
								key={preset.label}
								type="button"
								onClick={() => selectPreset(preset)}
								className={cn(
									"rounded-md px-3 py-1.5 text-left whitespace-nowrap",
									preset === activePreset
										? "bg-kumo-contrast text-kumo-inverse"
										: "text-kumo-subtle hover:bg-kumo-control",
								)}
							>
								{preset.label}
							</button>
						))}
					</div>
					<div className="p-3">
						<DatePicker
							mode="range"
							selected={value}
							onChange={onChange}
							month={month}
							onMonthChange={setMonth}
							numberOfMonths={2}
						/>
					</div>
				</div>
			</Popover.Content>
		</Popover>
	);
}
