import { BarChart, LineChart, PieChart } from "echarts/charts";
import {
	AriaComponent,
	BrushComponent,
	GridComponent,
	MarkLineComponent,
	ToolboxComponent,
	TooltipComponent,
} from "echarts/components";
import * as echarts from "echarts/core";
import { CanvasRenderer } from "echarts/renderers";

// Kumo charts receive the echarts instance as a prop so only the modules
// registered here end up in the bundle. Kumo's TimeseriesChart always sets
// brush, toolbox and aria options, so those must be registered too.
echarts.use([
	BarChart,
	LineChart,
	PieChart,
	AriaComponent,
	BrushComponent,
	GridComponent,
	MarkLineComponent,
	ToolboxComponent,
	TooltipComponent,
	CanvasRenderer,
]);

export { echarts };
