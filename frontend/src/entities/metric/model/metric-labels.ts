import type { MetricName } from "#/shared/api/generated/greentrack.schemas";

export const METRIC_LABELS: Record<MetricName, string> = {
	electricity: "Electricity",
	water: "Water",
	recycling: "Recycling",
};
