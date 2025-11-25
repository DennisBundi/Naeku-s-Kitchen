"use client"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function AdminOrdersPage() {
    // Mock data
    const orders = [
        { id: "ORD-001", customer: "Alice Wanjiku", date: "2023-10-25", total: "KES 1,450", status: "Pending", type: "Delivery" },
        { id: "ORD-002", customer: "Brian Omondi", date: "2023-10-24", total: "KES 850", status: "Delivered", type: "Pickup" },
        { id: "ORD-003", customer: "Carol Kamau", date: "2023-10-24", total: "KES 2,200", status: "Preparing", type: "Delivery" },
    ]

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold tracking-tight">Orders</h1>
                <Button>Export Orders</Button>
            </div>

            <div className="rounded-md border bg-background">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Order ID</TableHead>
                            <TableHead>Customer</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Total</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {orders.map((order) => (
                            <TableRow key={order.id}>
                                <TableCell className="font-medium">{order.id}</TableCell>
                                <TableCell>{order.customer}</TableCell>
                                <TableCell>{order.date}</TableCell>
                                <TableCell>{order.type}</TableCell>
                                <TableCell>
                                    <Badge variant={order.status === "Delivered" ? "default" : "secondary"}>
                                        {order.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">{order.total}</TableCell>
                                <TableCell className="text-right">
                                    <Select defaultValue={order.status}>
                                        <SelectTrigger className="w-[130px] ml-auto">
                                            <SelectValue placeholder="Status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Pending">Pending</SelectItem>
                                            <SelectItem value="Preparing">Preparing</SelectItem>
                                            <SelectItem value="Delivered">Delivered</SelectItem>
                                            <SelectItem value="Cancelled">Cancelled</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
