import React from "react";
import { Search, Bell, User, Sun, Moon, Menu } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface TopbarProps {
    onMenuClick?: () => void;
}

export function Topbar({ onMenuClick }: TopbarProps) {
    const [isDark, setIsDark] = React.useState(false);

    React.useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDark]);

    return (
        <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b bg-background/95 px-6 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex items-center gap-4 w-full max-w-md">
                <Button variant="ghost" size="icon" className="md:hidden -ml-2" onClick={onMenuClick}>
                    <Menu className="h-5 w-5" />
                </Button>
                {/* Search */}
                <div className="flex w-full items-center gap-2 rounded-md border bg-muted/50 px-3 py-1.5 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">
                    <Search className="h-4 w-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="w-full bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                    />
                </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
                {/* Theme Toggle (Mock -> Real) */}
                <Button variant="ghost" size="icon" onClick={() => setIsDark(!isDark)}>
                    {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                </Button>

                {/* Notifications */}
                <Button variant="ghost" size="icon" className="relative">
                    <Bell className="h-5 w-5" />
                    <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-primary ring-2 ring-background" />
                </Button>

                {/* Profile */}
                <div className="flex items-center gap-3 pl-4 border-l">
                    <div className="hidden text-right sm:block">
                        <p className="text-sm font-medium leading-none">John Doe</p>
                        <p className="text-xs text-muted-foreground">Admin</p>
                    </div>
                    <div className="h-9 w-9 rounded-full bg-muted flex items-center justify-center border">
                        <User className="h-5 w-5 text-muted-foreground" />
                    </div>
                </div>
            </div>
        </header>
    );
}
