import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type OrderStatus = "fulfilled" | "unfulfilled" | "cancelled";

interface Order {
  id: string;
  orderNumber: string;
  customer: string;
  total: number;
  status: OrderStatus;
  date: string;
}

const orders: Order[] = [
  { id: "o1", orderNumber: "#1001", customer: "Lena Fischer", total: 129.99, status: "fulfilled", date: "2024-04-01T10:15:00Z" },
  { id: "o2", orderNumber: "#1002", customer: "Marcus Webb", total: 54.49, status: "unfulfilled", date: "2024-04-03T14:30:00Z" },
  { id: "o3", orderNumber: "#1003", customer: "Aisha Kamara", total: 312.0, status: "fulfilled", date: "2024-04-05T09:00:00Z" },
  { id: "o4", orderNumber: "#1004", customer: "Tom Eriksson", total: 88.75, status: "cancelled", date: "2024-04-06T16:45:00Z" },
  { id: "o5", orderNumber: "#1005", customer: "Priya Nair", total: 220.0, status: "fulfilled", date: "2024-04-08T11:20:00Z" },
  { id: "o6", orderNumber: "#1006", customer: "Carlos Mendez", total: 47.99, status: "unfulfilled", date: "2024-04-09T13:10:00Z" },
  { id: "o7", orderNumber: "#1007", customer: "Yuki Tanaka", total: 175.5, status: "fulfilled", date: "2024-04-11T08:55:00Z" },
  { id: "o8", orderNumber: "#1008", customer: "Sophie Müller", total: 63.0, status: "cancelled", date: "2024-04-12T17:30:00Z" },
  { id: "o9", orderNumber: "#1009", customer: "James Okonkwo", total: 399.99, status: "unfulfilled", date: "2024-04-14T10:05:00Z" },
  { id: "o10", orderNumber: "#1010", customer: "Nina Petrov", total: 142.25, status: "fulfilled", date: "2024-04-15T15:40:00Z" },
];

const statusStyles: Record<
  OrderStatus,
  { variant: "outline" | "secondary" | "destructive"; className: string }
> = {
  fulfilled: { variant: "outline", className: "border-green-200 bg-green-50 text-green-700" },
  unfulfilled: { variant: "outline", className: "border-yellow-200 bg-yellow-50 text-yellow-700" },
  cancelled: { variant: "outline", className: "border-red-200 bg-red-50 text-red-700" },
};

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Orders</h2>
        <p className="text-muted-foreground">View and manage customer orders.</p>
      </div>

      <div className="rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => {
              const { variant, className } = statusStyles[order.status];
              return (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.orderNumber}</TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell>
                    <Badge variant={variant} className={className}>
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell>${order.total.toFixed(2)}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(order.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
