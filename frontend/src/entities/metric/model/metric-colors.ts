import { ChartPalette } from "@cloudflare/kumo";
import type { MetricName } from "#/shared/api/generated/greentrack.schemas";

export const METRIC_COLORS: Record<MetricName, string> = {
	electricity: ChartPalette.categorical(1), // yellow
	water: ChartPalette.categorical(0), // blue
	recycling: ChartPalette.semantic("Success"), // green
};
