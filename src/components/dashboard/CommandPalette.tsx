import { useEffect, useState } from "react";
import { Search, FileText, UserPlus, ShoppingCart, Monitor } from "lucide-react";

interface CommandItem {
    icon: any;
    label: string;
    shortcut?: string;
    action: () => void;
}

export function CommandPalette() {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");

    useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setOpen((open) => !open);
            }
        };

        document.addEventListener("keydown", down);
        return () => document.removeEventListener("keydown", down);
    }, []);

    if (!open) return null;

    const items: CommandItem[] = [
        { icon: FileText, label: "View Reports", action: () => console.log("Reports") },
        { icon: ShoppingCart, label: "Create Order", shortcut: "C", action: () => console.log("Create Order") },
        { icon: UserPlus, label: "Add Customer", shortcut: "A", action: () => console.log("Add User") },
        { icon: Monitor, label: "Go to Dashboard", action: () => console.log("Dashboard") },
    ];

    const filteredItems = items.filter(item =>
        item.label.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh] bg-background/80 backdrop-blur-sm transition-all" onClick={() => setOpen(false)}>
            <div
                className="w-full max-w-lg overflow-hidden rounded-xl border bg-popover text-popover-foreground shadow-2xl animate-in fade-in-0 zoom-in-95"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center border-b px-3">
                    <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
                    <input
                        className="flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="Type a command or search..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        autoFocus
                    />
                    <div className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded border">ESC</div>
                </div>
                <div className="p-1 max-h-[300px] overflow-y-auto">
                    {filteredItems.length === 0 ? (
                        <div className="py-6 text-center text-sm text-muted-foreground">
                            No results found.
                        </div>
                    ) : (
                        <div className="space-y-1">
                            <div className="px-2 py-1.5 text-xs font-medium text-muted-foreground">
                                Suggestions
                            </div>
                            {filteredItems.map((item) => (
                                <button
                                    key={item.label}
                                    onClick={() => {
                                        item.action();
                                        setOpen(false);
                                    }}
                                    className="relative flex w-full cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-accent hover:text-accent-foreground aria-selected:bg-accent aria-selected:text-accent-foreground"
                                >
                                    <item.icon className="mr-2 h-4 w-4" />
                                    <span>{item.label}</span>
                                    {item.shortcut && (
                                        <span className="ml-auto text-xs tracking-widest text-muted-foreground bg-muted px-1.5 rounded">
                                            {item.shortcut}
                                        </span>
                                    )}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
                <div className="border-t p-2 text-xs text-muted-foreground flex justify-between px-4">
                    <span>ProTip: Press ⌘K to open this anytime</span>
                </div>
            </div>
        </div>
    );
}
