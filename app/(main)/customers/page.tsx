import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Customer {
  id: string;
  name: string;
  email: string;
  totalOrders: number;
  totalSpent: number;
  location: string;
  joinedAt: string;
}

const customers: Customer[] = [
  { id: "c1", name: "Lena Fischer", email: "lena.fischer@example.com", totalOrders: 8, totalSpent: 742.5, location: "Berlin, DE", joinedAt: "2023-02-14T00:00:00Z" },
  { id: "c2", name: "Marcus Webb", email: "marcus.webb@example.com", totalOrders: 3, totalSpent: 189.97, location: "London, UK", joinedAt: "2023-05-20T00:00:00Z" },
  { id: "c3", name: "Aisha Kamara", email: "aisha.kamara@example.com", totalOrders: 12, totalSpent: 1340.0, location: "Lagos, NG", joinedAt: "2022-11-08T00:00:00Z" },
  { id: "c4", name: "Tom Eriksson", email: "tom.eriksson@example.com", totalOrders: 5, totalSpent: 410.25, location: "Stockholm, SE", joinedAt: "2023-01-30T00:00:00Z" },
  { id: "c5", name: "Priya Nair", email: "priya.nair@example.com", totalOrders: 9, totalSpent: 880.0, location: "Mumbai, IN", joinedAt: "2022-09-15T00:00:00Z" },
  { id: "c6", name: "Carlos Mendez", email: "carlos.mendez@example.com", totalOrders: 2, totalSpent: 95.98, location: "Mexico City, MX", joinedAt: "2024-01-05T00:00:00Z" },
  { id: "c7", name: "Yuki Tanaka", email: "yuki.tanaka@example.com", totalOrders: 6, totalSpent: 528.45, location: "Tokyo, JP", joinedAt: "2023-07-22T00:00:00Z" },
  { id: "c8", name: "Sophie Müller", email: "sophie.mueller@example.com", totalOrders: 4, totalSpent: 263.0, location: "Vienna, AT", joinedAt: "2023-03-11T00:00:00Z" },
  { id: "c9", name: "James Okonkwo", email: "james.okonkwo@example.com", totalOrders: 7, totalSpent: 914.99, location: "Nairobi, KE", joinedAt: "2022-12-01T00:00:00Z" },
  { id: "c10", name: "Nina Petrov", email: "nina.petrov@example.com", totalOrders: 11, totalSpent: 1125.75, location: "Prague, CZ", joinedAt: "2022-08-19T00:00:00Z" },
];

export default function CustomersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Customers</h2>
        <p className="text-muted-foreground">Browse and manage your customers.</p>
      </div>

      <div className="rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Orders</TableHead>
              <TableHead>Total Spent</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Joined</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {customers.map((customer) => (
              <TableRow key={customer.id}>
                <TableCell className="font-medium">{customer.name}</TableCell>
                <TableCell className="text-muted-foreground">{customer.email}</TableCell>
                <TableCell>{customer.totalOrders}</TableCell>
                <TableCell>${customer.totalSpent.toFixed(2)}</TableCell>
                <TableCell className="text-muted-foreground">{customer.location}</TableCell>
                <TableCell className="text-muted-foreground">
                  {new Date(customer.joinedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
