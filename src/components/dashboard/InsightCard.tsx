import { Lightbulb } from "lucide-react";

export function InsightCard() {
    return (
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 flex items-start gap-4 mb-6">
            <div className="p-2 bg-primary/10 rounded-full shrink-0">
                <Lightbulb className="h-5 w-5 text-primary" />
            </div>
            <div>
                <h4 className="font-semibold text-foreground flex items-center gap-2">
                    Insight
                    <span className="text-xs font-normal text-muted-foreground bg-background border px-2 py-0.5 rounded-full">AI Generated</span>
                </h4>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                    Revenue increased by <span className="font-medium text-emerald-600">+18%</span> driven by strong performance in the <span className="font-medium text-foreground">Electronics</span> category. Subscription retention is at an all-time high of <span className="font-medium text-foreground">98%</span>.
                </p>
            </div>
        </div>
    );
}
