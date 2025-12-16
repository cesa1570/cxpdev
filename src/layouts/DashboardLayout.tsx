import React, { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { CommandPalette } from "@/components/dashboard/CommandPalette";
import { cn } from "@/utils/cn";

interface DashboardLayoutProps {
    children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-muted/40">
            <Sidebar
                collapsed={sidebarCollapsed}
                setCollapsed={setSidebarCollapsed}
                mobileOpen={mobileOpen}
                setMobileOpen={setMobileOpen}
            />

            <div className={cn(
                "flex flex-1 flex-col transition-all duration-300 ease-in-out",
                sidebarCollapsed ? "md:ml-20" : "md:ml-[260px]" // Margin for fixed sidebar
            )}>
                <Topbar onMenuClick={() => setMobileOpen(true)} />

                <main className="flex-1 p-6 lg:p-8 overflow-x-hidden">
                    {children}
                </main>
            </div>
            <CommandPalette />
        </div>
    );
}
