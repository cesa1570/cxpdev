import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";


const products = [
    {
        name: "Wireless Headphones",
        price: "$250.00",
        sales: 1234,
        stock: 45,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=64&h=64&q=80&fit=crop",
        fallback: "WH"
    },
    {
        name: "Mechanical Keyboard",
        price: "$120.00",
        sales: 850,
        stock: 8, // Low stock
        image: "https://images.unsplash.com/photo-1587829741301-dc798b91a91e?w=64&h=64&q=80&fit=crop",
        fallback: "MK"
    },
    {
        name: "Smart Watch Gen 5",
        price: "$399.00",
        sales: 645,
        stock: 120,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=64&h=64&q=80&fit=crop",
        fallback: "SW"
    },
    {
        name: "Ergonomic Chair",
        price: "$299.00",
        sales: 432,
        stock: 2, // Critical stock
        image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=64&h=64&q=80&fit=crop",
        fallback: "EC"
    },
    {
        name: "Gaming Mouse",
        price: "$89.00",
        sales: 320,
        stock: 50,
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=64&h=64&q=80&fit=crop",
        fallback: "GM"
    }
];

export function TopProducts() {
    return (
        <div className="space-y-6">
            {products.map((product) => (
                <div key={product.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                            <AvatarImage src={product.image} alt={product.name} className="object-cover" />
                            <AvatarFallback>{product.fallback}</AvatarFallback>
                        </Avatar>
                        <div className="space-y-1">
                            <p className="text-sm font-medium leading-none">{product.name}</p>
                            <p className="text-xs text-muted-foreground">{product.price}</p>
                        </div>
                    </div>

                    <div className="flex flex-col items-end gap-1">
                        <span className="font-bold text-sm">{product.sales} sold</span>
                        {product.stock <= 10 && (
                            <Badge variant="destructive" className="h-5 px-1.5 text-[10px]">
                                {product.stock <= 5 ? `Critical (${product.stock})` : `Low Stock (${product.stock})`}
                            </Badge>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}
