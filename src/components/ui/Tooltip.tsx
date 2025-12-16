import React, { useState } from 'react';
import { Info } from 'lucide-react';
import { cn } from "@/utils/cn";

interface TooltipProps {
    content: string;
    children?: React.ReactNode;
    className?: string; // wrapper className
}

export function InfoTooltip({ content, children, className }: TooltipProps) {
    const [isVisible, setIsVisible] = useState(false);

    return (
        <div
            className={cn("relative inline-flex items-center", className)}
            onMouseEnter={() => setIsVisible(true)}
            onMouseLeave={() => setIsVisible(false)}
        >
            {children || <Info className="h-4 w-4 text-muted-foreground cursor-help opacity-70 hover:opacity-100 transition-opacity" />}

            {isVisible && (
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-popover text-popover-foreground text-xs rounded-md shadow-md border z-50 animate-in fade-in zoom-in-95 duration-200">
                    {content}
                    {/* Tiny arrow */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-popover" />
                </div>
            )}
        </div>
    );
}
