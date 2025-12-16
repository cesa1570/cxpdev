import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
    LayoutDashboard,
    Settings,
    ChevronLeft,
    ChevronDown,
    Circle,
    LogOut,
} from 'lucide-react';
import { cn } from "@/utils/cn";
import { Button } from "@/components/ui/Button";

// Define section type for the WowDash structure
type MenuSection = {
    title?: string;
    items: MenuItem[];
};

type MenuItem = {
    name: string;
    icon: React.ElementType;
    path?: string;
    children?: MenuItem[];
    highlight?: boolean;
};

const menuSections: MenuSection[] = [
    {
        items: [
            {
                name: "Dashboard",
                icon: LayoutDashboard,
                highlight: true,
                children: [
                    { name: "Overview", icon: Circle, path: "/" },
                    { name: "eCommerce", icon: Circle, path: "/ecommerce" },
                    { name: "Analytics", icon: Circle, path: "/analytics" },
                    { name: "POS & Inventory", icon: Circle, path: "/pos" },
                    { name: "IoT Monitor", icon: Circle, path: "/iot" },
                ]
            }
        ]
    },
    {
        title: "System",
        items: [
            { name: "Settings", icon: Settings, path: "/settings" },
        ]
    }
];

interface SidebarProps {
    collapsed: boolean;
    setCollapsed: (collapsed: boolean) => void;
    mobileOpen: boolean;
    setMobileOpen: (open: boolean) => void;
}

export function Sidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }: SidebarProps) {
    const location = useLocation();
    const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({ "Dashboard": true });

    const toggleMenu = (name: string) => {
        if (collapsed) {
            setCollapsed(false);
            setTimeout(() => {
                setOpenMenus(prev => ({ ...prev, [name]: !prev[name] }));
            }, 150);
        } else {
            setOpenMenus(prev => ({ ...prev, [name]: !prev[name] }));
        }
    };

    const isPathActive = (path?: string) => {
        if (!path) return false;
        if (path === "/" && location.pathname === "/") return true;
        if (path !== "/" && location.pathname.startsWith(path)) return true;
        return false;
    };

    const renderMenuItem = (item: MenuItem, level = 0) => {
        const hasChildren = item.children && item.children.length > 0;
        const isOpen = openMenus[item.name];
        const isActive = isPathActive(item.path);
        // isChildActive removed as unused
        const isSpecialHighlight = item.highlight;

        if (hasChildren) {
            return (
                <div key={item.name} className="space-y-1">
                    <button
                        onClick={() => toggleMenu(item.name)}
                        className={cn(
                            "w-full flex items-center justify-between px-4 py-3 text-sm font-medium transition-all duration-200",
                            isSpecialHighlight
                                ? "bg-blue-600 text-white shadow-md shadow-blue-200 rounded-xl"
                                : "text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg",
                            collapsed && "justify-center px-2"
                        )}
                    >
                        <div className="flex items-center gap-3">
                            <item.icon className={cn(
                                "h-5 w-5 flex-shrink-0",
                                isSpecialHighlight ? "text-white" : "text-slate-500"
                            )} />
                            {!collapsed && <span>{item.name}</span>}
                        </div>
                        {!collapsed && (
                            <ChevronDown className={cn(
                                "h-4 w-4 transition-transform duration-200",
                                isOpen && "rotate-180",
                                isSpecialHighlight ? "text-white" : "text-slate-400"
                            )} />
                        )}
                    </button>
                    {!collapsed && isOpen && (
                        <div className="space-y-1 mt-1">
                            {item.children!.map(child => renderMenuItem(child, level + 1))}
                        </div>
                    )}
                </div>
            )
        }

        return (
            <Link
                key={item.name}
                to={item.path!}
                className={cn(
                    "flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all duration-200 group relative",
                    level > 0 ? "pl-12" : "rounded-lg",
                    isActive
                        ? "text-blue-600 bg-blue-50"
                        : "text-slate-600 hover:text-blue-600 hover:bg-slate-50",
                    level > 0 && "hover:bg-transparent hover:translate-x-1",
                    collapsed && "justify-center px-2 pl-2"
                )}
            >
                {level === 0 && <item.icon className={cn("h-5 w-5 flex-shrink-0 text-slate-500 group-hover:text-blue-600", isActive && "text-blue-600")} />}

                {level > 0 && (
                    <span className={cn(
                        "h-1.5 w-1.5 rounded-full mr-2 transition-colors",
                        isActive ? "bg-blue-600" : "bg-slate-300 group-hover:bg-blue-400"
                    )}></span>
                )}

                {!collapsed && <span>{item.name}</span>}

                {collapsed && (
                    <div className="absolute left-full ml-4 rounded-md bg-slate-900 text-white px-2 py-1 text-xs opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap shadow-xl">
                        {item.name}
                    </div>
                )}
            </Link>
        );
    };

    return (
        <>
            {/* Mobile Backdrop */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 md:hidden backdrop-blur-sm"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            <aside
                id="sidebar-main"
                className={cn(
                    "fixed inset-y-0 left-0 z-50 flex h-full flex-col border-r border-slate-200 bg-white transition-all duration-300 ease-in-out md:translate-x-0",
                    // NOTE: Removed md:relative to keep it fixed.
                    collapsed ? "w-20" : "w-[260px]",
                    mobileOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                {/* Header */}
                <div className="flex h-[72px] items-center px-6 shrink-0 gap-3">
                    {!collapsed && (
                        <div className="flex items-center gap-3">
                            {/* CXPDEV "Cool" Logo - Blue Rounded Square with stylized C */}
                            <div className="h-9 w-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/20">
                                <span className="font-bold text-xl tracking-tighter">C</span>
                            </div>
                            <span className="text-xl font-bold text-slate-900 tracking-tight">CXPDEV</span>
                        </div>
                    )}
                    {collapsed && (
                        <div className="h-9 w-9 rounded-xl bg-blue-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-blue-600/20">
                            <span className="font-bold text-xl">C</span>
                        </div>
                    )}

                    <Button
                        variant="ghost"
                        size="icon"
                        className="md:hidden ml-auto"
                        onClick={() => setMobileOpen(false)}
                    >
                        <ChevronLeft className="h-5 w-5" />
                    </Button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-4 space-y-6 scrollbar-thin scrollbar-thumb-slate-200">
                    {menuSections.map((section, idx) => (
                        <div key={idx}>
                            {section.title && !collapsed && (
                                <h3 className="px-4 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                                    {section.title}
                                </h3>
                            )}
                            <div className="space-y-1">
                                {section.items.map(item => renderMenuItem(item))}
                            </div>
                        </div>
                    ))}
                </nav>

                {/* Footer */}
                <div className="p-4 border-t border-slate-100 shrink-0">
                    <button className={cn(
                        "flex items-center gap-3 px-4 py-3 w-full text-sm font-medium text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors",
                        collapsed && "justify-center px-0"
                    )}>
                        <LogOut className="h-5 w-5" />
                        {!collapsed && <span>Log out</span>}
                    </button>
                </div>
            </aside>
        </>
    );
}
