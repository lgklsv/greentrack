type SparklineProps = {
	values: number[];
	className?: string;
};

export function Sparkline({ values, className }: SparklineProps) {
	const min = Math.min(...values);
	const max = Math.max(...values);
	const range = max - min || 1;

	const points = values
		.map((value, index) => {
			const x = (index / (values.length - 1)) * 100;
			const y = 100 - ((value - min) / range) * 100;
			return `${x},${y}`;
		})
		.join(" ");

	return (
		<svg
			viewBox="0 -5 100 110"
			preserveAspectRatio="none"
			className={className}
			aria-hidden="true"
		>
			<polyline
				points={points}
				fill="none"
				stroke="currentColor"
				strokeWidth={2}
				strokeLinejoin="round"
				strokeLinecap="round"
				vectorEffect="non-scaling-stroke"
			/>
		</svg>
	);
}
