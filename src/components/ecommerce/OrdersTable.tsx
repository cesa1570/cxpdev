import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Search, ChevronLeft, ChevronRight, CreditCard, Smartphone, Wallet, CheckSquare, Download, Trash2, ListFilter, MoreHorizontal } from "lucide-react";
import { OrderDetailsModal } from "./OrderDetailsModal";

// Mock Data
const ordersData = [
    { id: '#ORD-7231', customer: 'Alex Thompson', status: 'paid', total: '$120.50', date: 'Oct 24, 2023', payment: 'card' },
    { id: '#ORD-7232', customer: 'Sarah Parker', status: 'pending', total: '$450.00', date: 'Oct 24, 2023', payment: 'paypal' },
    { id: '#ORD-7233', customer: 'James Wilson', status: 'cancelled', total: '$210.20', date: 'Oct 23, 2023', payment: 'promptpay' },
    { id: '#ORD-7234', customer: 'Emily Chen', status: 'paid', total: '$85.00', date: 'Oct 23, 2023', payment: 'card' },
    { id: '#ORD-7235', customer: 'Michael Brown', status: 'paid', total: '$1,250.00', date: 'Oct 22, 2023', payment: 'card' },
    { id: '#ORD-7236', customer: 'Lisa Wang', status: 'pending', total: '$65.00', date: 'Oct 22, 2023', payment: 'promptpay' },
    { id: '#ORD-7237', customer: 'David Miller', status: 'paid', total: '$320.00', date: 'Oct 21, 2023', payment: 'paypal' },
];

export function OrdersTable() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedOrder, setSelectedOrder] = useState<any>(null); // For modal
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const [currentView, setCurrentView] = useState("All Orders");

    const filteredOrders = ordersData.filter(order =>
        (order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.customer.toLowerCase().includes(searchTerm.toLowerCase())) &&
        (currentView === "All Orders" ||
            (currentView === "Pending" && order.status === 'pending') ||
            (currentView === "Paid" && order.status === 'paid')
        )
    );

    const toggleSelectAll = () => {
        if (selectedRows.length === filteredOrders.length) {
            setSelectedRows([]);
        } else {
            setSelectedRows(filteredOrders.map(o => o.id));
        }
    };

    const toggleSelectRow = (id: string) => {
        if (selectedRows.includes(id)) {
            setSelectedRows(selectedRows.filter(rowId => rowId !== id));
        } else {
            setSelectedRows([...selectedRows, id]);
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'paid': return 'success';
            case 'pending': return 'warning';
            case 'cancelled': return 'destructive';
            default: return 'secondary';
        }
    };

    const getPaymentIcon = (method: string) => {
        switch (method) {
            case 'card': return <CreditCard className="h-4 w-4 text-muted-foreground" />;
            case 'paypal': return <Wallet className="h-4 w-4 text-blue-500" />;
            case 'promptpay': return <Smartphone className="h-4 w-4 text-purple-500" />;
            default: return <CreditCard className="h-4 w-4" />;
        }
    };

    return (
        <>
            <Card>
                <CardHeader className="flex flex-col md:flex-row md:items-center justify-between space-y-2 md:space-y-0 pb-4">
                    <div>
                        <CardTitle className="flex items-center gap-2">
                            Recent Orders
                            {selectedRows.length > 0 && (
                                <Badge variant="secondary" className="ml-2">
                                    {selectedRows.length} selected
                                </Badge>
                            )}
                        </CardTitle>
                        <CardDescription>Manage and view order details</CardDescription>
                    </div>
                    <div className="flex items-center space-x-2">
                        {/* Saved Views Dropdown Mock */}
                        <div className="relative group">
                            <Button variant="outline" size="sm" className="gap-2">
                                <ListFilter className="h-4 w-4" />
                                {currentView}
                            </Button>
                            <div className="absolute right-0 top-full mt-1 w-40 bg-popover border rounded-md shadow-lg hidden group-hover:block z-10 p-1">
                                {['All Orders', 'Pending', 'Paid', 'High Value'].map(view => (
                                    <div
                                        key={view}
                                        className="px-2 py-1.5 text-sm hover:bg-muted cursor-pointer rounded-sm"
                                        onClick={() => setCurrentView(view)}
                                    >
                                        {view}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search orders..."
                                className="pl-9 h-9 w-[150px] lg:w-[250px] rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="relative">
                    {/* Bulk Actions Bar */}
                    {selectedRows.length > 0 && (
                        <div className="absolute top-2 left-6 right-6 bg-primary text-primary-foreground p-2 rounded-md shadow-lg z-20 flex items-center justify-between animate-in slide-in-from-top-2">
                            <span className="text-sm font-medium pl-2">{selectedRows.length} items selected</span>
                            <div className="flex items-center gap-2">
                                <Button size="sm" variant="secondary" className="h-8 gap-2 text-xs">
                                    <CheckSquare className="h-3 w-3" />
                                    Mark Paid
                                </Button>
                                <Button size="sm" variant="secondary" className="h-8 gap-2 text-xs">
                                    <Download className="h-3 w-3" />
                                    Export
                                </Button>
                                <Button size="sm" variant="ghost" className="h-8 gap-2 text-xs text-red-600 hover:bg-red-50 hover:text-red-700">
                                    <Trash2 className="h-3 w-3" />
                                    Delete
                                </Button>
                            </div>
                        </div>
                    )}
                    <div className="rounded-md border">
                        <div className="w-full overflow-auto">
                            <table className="w-full caption-bottom text-sm text-left">
                                <thead className="[&_tr]:border-b">
                                    <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                        <th className="h-12 px-4 align-middle w-[40px]">
                                            <div
                                                className="flex h-4 w-4 items-center justify-center rounded border border-primary cursor-pointer"
                                                onClick={toggleSelectAll}
                                            >
                                                {selectedRows.length === filteredOrders.length && filteredOrders.length > 0 && <div className="h-2.5 w-2.5 bg-primary rounded-sm" />}
                                            </div>
                                        </th>
                                        <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Order ID</th>
                                        <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Customer</th>
                                        <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Status</th>
                                        <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Payment</th>
                                        <th className="h-12 px-4 align-middle font-medium text-muted-foreground text-right">Total</th>
                                        <th className="h-12 px-4 align-middle font-medium text-muted-foreground text-right">Date</th>
                                        <th className="h-12 px-4 align-middle font-medium text-muted-foreground text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="[&_tr:last-child]:border-0">
                                    {filteredOrders.length === 0 ? (
                                        <tr>
                                            <td colSpan={7} className="h-24 text-center text-muted-foreground">
                                                No results found.
                                            </td>
                                        </tr>
                                    ) : (
                                        filteredOrders.map((order) => (
                                            <tr key={order.id} className={`border-b transition-colors hover:bg-muted/50 ${selectedRows.includes(order.id) ? 'bg-muted' : ''}`}>
                                                <td className="p-4">
                                                    <div
                                                        className={`flex h-4 w-4 items-center justify-center rounded border cursor-pointer ${selectedRows.includes(order.id) ? 'border-primary bg-primary text-primary-foreground' : 'border-input'}`}
                                                        onClick={() => toggleSelectRow(order.id)}
                                                    >
                                                        {selectedRows.includes(order.id) && <div className="h-2.5 w-2.5 bg-white rounded-sm" />}
                                                    </div>
                                                </td>
                                                <td className="p-4 font-medium">{order.id}</td>
                                                <td className="p-4">{order.customer}</td>
                                                <td className="p-4">
                                                    <Badge variant={getStatusColor(order.status) as any}>
                                                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                                    </Badge>
                                                </td>
                                                <td className="p-4 flex items-center gap-2">
                                                    {getPaymentIcon(order.payment)}
                                                    <span className="capitalize text-muted-foreground hidden sm:inline-block">{order.payment}</span>
                                                </td>
                                                <td className="p-4 text-right font-bold">{order.total}</td>
                                                <td className="p-4 text-right text-muted-foreground">{order.date}</td>
                                                <td className="p-4 text-right">
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="h-8 w-8 p-0"
                                                        onClick={() => setSelectedOrder(order)}
                                                    >
                                                        <span className="sr-only">Open menu</span>
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className="flex items-center justify-end space-x-2 py-4">
                        <div className="space-x-2">
                            <Button variant="outline" size="sm" disabled>
                                <ChevronLeft className="h-4 w-4" />
                                Previous
                            </Button>
                            <Button variant="outline" size="sm" disabled>
                                Next
                                <ChevronRight className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {selectedOrder && (
                <OrderDetailsModal open={!!selectedOrder} onClose={() => setSelectedOrder(null)} order={selectedOrder} />
            )}
        </>
    );
}
