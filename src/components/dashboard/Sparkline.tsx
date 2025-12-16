import { ResponsiveContainer, AreaChart, Area } from "recharts";

interface SparklineProps {
    data: number[];
    color?: string;
}

export function Sparkline({ data, color = "#10b981" }: SparklineProps) {
    const chartData = data.map((val, i) => ({ i, val }));

    return (
        <div className="h-[40px] w-[80px]">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                    <Area
                        type="monotone"
                        dataKey="val"
                        stroke={color}
                        fill={color}
                        fillOpacity={0.2}
                        strokeWidth={2}
                        isAnimationActive={true}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}
