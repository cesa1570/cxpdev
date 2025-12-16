import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Search, ShoppingCart, Trash2, Plus, Minus, CreditCard } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";

const products = [
    { id: 1, name: "Wireless Headphones", price: 129.00, image: "🎧", color: "bg-blue-100 dark:bg-blue-900/20" },
    { id: 2, name: "Ergonomic Chair", price: 349.00, image: "🪑", color: "bg-amber-100 dark:bg-amber-900/20" },
    { id: 3, name: "Keyboard", price: 199.00, image: "⌨️", color: "bg-purple-100 dark:bg-purple-900/20" },
    { id: 4, name: "Smart Watch", price: 299.00, image: "⌚", color: "bg-emerald-100 dark:bg-emerald-900/20" },
    { id: 5, name: "Mouse", price: 89.00, image: "🖱️", color: "bg-gray-100 dark:bg-gray-800" },
    { id: 6, name: "Laptop Stand", price: 49.00, image: "📐", color: "bg-indigo-100 dark:bg-indigo-900/20" },
    { id: 7, name: "Webcam 4K", price: 159.00, image: "📷", color: "bg-pink-100 dark:bg-pink-900/20" },
    { id: 8, name: "Desk Lamp", price: 39.00, image: "💡", color: "bg-yellow-100 dark:bg-yellow-900/20" },
];

export function PosTerminal() {
    const [cart, setCart] = useState<{ id: number, name: string, price: number, qty: number }[]>([]);

    const addToCart = (product: any) => {
        setCart(prev => {
            const existing = prev.find(p => p.id === product.id);
            if (existing) {
                return prev.map(p => p.id === product.id ? { ...p, qty: p.qty + 1 } : p);
            }
            return [...prev, { ...product, qty: 1 }];
        });
    };

    const removeFromCart = (id: number) => {
        setCart(prev => prev.filter(p => p.id !== id));
    };

    const updateQty = (id: number, delta: number) => {
        setCart(prev => prev.map(p => {
            if (p.id === id) {
                const newQty = Math.max(1, p.qty + delta);
                return { ...p, qty: newQty };
            }
            return p;
        }));
    };

    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    return (
        <div className="grid gap-6 md:grid-cols-3 h-[calc(100vh-220px)] min-h-[600px]">
            <div className="md:col-span-2 space-y-4 flex flex-col h-full">
                <div className="flex gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search products..." className="pl-9 h-10" />
                    </div>
                    <Button variant="outline">
                        Scan Barcode
                    </Button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 overflow-y-auto pr-2 pb-2 content-start">
                    {products.map((product) => (
                        <Card key={product.id} className="cursor-pointer hover:border-primary transition-all active:scale-95 group h-fit" onClick={() => addToCart(product)}>
                            <CardContent className="p-4 flex flex-col items-center text-center gap-3">
                                <div className={`h-24 w-24 rounded-full flex items-center justify-center text-4xl mb-2 transition-transform group-hover:scale-110 ${product.color}`}>
                                    {product.image}
                                </div>
                                <div className="space-y-1">
                                    <h4 className="font-medium line-clamp-1 leading-tight">{product.name}</h4>
                                    <p className="font-bold text-primary">${product.price.toFixed(2)}</p>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            <div className="md:col-span-1 h-full">
                <Card className="h-full flex flex-col border-2 border-muted/50">
                    <CardHeader className="pb-3 border-b bg-muted/20">
                        <CardTitle className="flex items-center justify-between text-base">
                            Current Order
                            <Badge variant="secondary" className="ml-2">{cart.reduce((a, b) => a + b.qty, 0)} items</Badge>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
                        {cart.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-muted-foreground space-y-4 opacity-50">
                                <div className="p-4 rounded-full bg-muted">
                                    <ShoppingCart className="h-8 w-8" />
                                </div>
                                <p>Cart is empty</p>
                            </div>
                        ) : (
                            cart.map((item) => (
                                <div key={item.id} className="flex gap-3 items-start group">
                                    <div className="flex-1 space-y-1">
                                        <div className="font-medium text-sm">{item.name}</div>
                                        <div className="text-xs text-muted-foreground">${item.price.toFixed(2)} / unit</div>
                                    </div>
                                    <div className="flex flex-col items-end gap-1">
                                        <div className="font-bold text-sm">
                                            ${(item.price * item.qty).toFixed(2)}
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Button variant="outline" size="icon" className="h-6 w-6" onClick={(e) => { e.stopPropagation(); updateQty(item.id, -1); }}>
                                                <Minus className="h-3 w-3" />
                                            </Button>
                                            <span className="w-6 text-center text-xs font-medium">{item.qty}</span>
                                            <Button variant="outline" size="icon" className="h-6 w-6" onClick={(e) => { e.stopPropagation(); updateQty(item.id, 1); }}>
                                                <Plus className="h-3 w-3" />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="h-6 w-6 text-red-500 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => { e.stopPropagation(); removeFromCart(item.id); }}>
                                                <Trash2 className="h-3 w-3" />
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </CardContent>
                    <div className="p-4 border-t bg-muted/20 space-y-4 mt-auto">
                        <div className="space-y-1.5">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Subtotal</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Tax (7%)</span>
                                <span>${(total * 0.07).toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between font-bold text-lg pt-2 border-t">
                                <span>Total</span>
                                <span className="text-primary">${(total * 1.07).toFixed(2)}</span>
                            </div>
                        </div>
                        <Button className="w-full gap-2 text-md font-semibold h-11" size="lg" disabled={cart.length === 0}>
                            <CreditCard className="h-5 w-5" />
                            Checkout
                        </Button>
                    </div>
                </Card>
            </div>
        </div>
    );
}
