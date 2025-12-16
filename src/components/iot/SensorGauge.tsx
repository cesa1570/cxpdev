

interface SensorGaugeProps {
    label: string;
    value: number;
    unit: string;
    max?: number;
    threshold?: number;
}

export function SensorGauge({ label, value, unit, max = 100, threshold = 80 }: SensorGaugeProps) {
    const percentage = Math.min((value / max) * 100, 100);
    const radius = 40;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    // Determine color based on threshold (Simple: Value > Threshold = Danger)
    const isCritical = value > threshold;
    const colorClass = isCritical ? "text-red-500" : "text-emerald-500";
    const strokeClass = isCritical ? "stroke-red-500" : "stroke-emerald-500";

    return (
        <div className="flex flex-col items-center">
            <div className="relative h-32 w-32 flex items-center justify-center">
                {/* Background Circle */}
                <svg className="h-full w-full rotate-[-90deg]" viewBox="0 0 100 100">
                    <circle
                        className="stroke-muted text-muted"
                        strokeWidth="8"
                        fill="transparent"
                        r={radius}
                        cx="50"
                        cy="50"
                    />
                    {/* Progress Circle */}
                    <circle
                        className={`${strokeClass} transition-all duration-1000 ease-out`}
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        fill="transparent"
                        r={radius}
                        cx="50"
                        cy="50"
                    />
                </svg>
                {/* Centered Value */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className={`text-2xl font-bold ${colorClass} transition-colors`}>{value}</span>
                    <span className="text-xs text-muted-foreground">{unit}</span>
                </div>
            </div>
            <span className="font-medium mt-2">{label}</span>
            {isCritical && (
                <span className="text-[10px] uppercase font-bold text-red-500 animate-pulse mt-1">
                    Critical Level
                </span>
            )}
        </div>
    );
}
