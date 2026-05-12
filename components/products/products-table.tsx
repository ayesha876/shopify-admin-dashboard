"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useAppSelector, useAppDispatch } from "@/lib/store";
import {
  setFilter,
  updateProductStatus,
  deleteProduct,
} from "@/lib/features/productsSlice";
import type { ProductsFilter } from "@/lib/features/productsSlice";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Product, ProductStatus } from "@/types/product";
import ProductFormModal from "@/components/products/product-form-modal";
import { ChevronDown, PackageSearch, Pencil, Plus } from "lucide-react";

const statusStyles: Record<
  ProductStatus,
  { variant: "outline" | "secondary"; className: string }
> = {
  active: {
    variant: "outline",
    className: "border-green-200 bg-green-50 text-green-700",
  },
  draft: {
    variant: "outline",
    className: "border-yellow-200 bg-yellow-50 text-yellow-700",
  },
  archived: { variant: "secondary", className: "" },
};

function ProductsTableSkeleton() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <Skeleton className="h-8 w-60" />
        <Skeleton className="h-8 w-36" />
        <Skeleton className="ml-auto h-8 w-28" />
      </div>
      <div className="rounded-lg border border-border">
        <div className="border-b p-3">
          <div className="flex gap-4">
            {[4, 14, 8, 8, 8, 12, 12, 6].map((w, i) => (
              <Skeleton key={i} className="h-4" style={{ width: `${w}%` }} />
            ))}
          </div>
        </div>
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-4 border-b p-3 last:border-b-0"
          >
            <Skeleton className="h-4 w-4 shrink-0 rounded" />
            <Skeleton className="h-4 flex-1" />
            <Skeleton className="h-5 w-16 rounded-full" />
            <Skeleton className="h-4 w-14" />
            <Skeleton className="h-4 w-10" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-6" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProductsTable() {
  const dispatch = useAppDispatch();
  const { items, filter } = useAppSelector((s) => s.products);

  const [isMounted, setIsMounted] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | undefined>(
    undefined
  );

  useEffect(() => {
    const t = setTimeout(() => setIsMounted(true), 600);
    return () => clearTimeout(t);
  }, []);

  if (!isMounted) return <ProductsTableSkeleton />;

  const filtered = items.filter((p) => {
    const matchesFilter = filter === "all" || p.status === filter;
    const matchesSearch =
      search === "" ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.vendor.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const allSelected =
    filtered.length > 0 && filtered.every((p) => selectedIds.includes(p.id));
  const someSelected = filtered.some((p) => selectedIds.includes(p.id));

  function toggleSelectAll() {
    if (allSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map((p) => p.id));
    }
  }

  function toggleSelectOne(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  function handleBulkStatus(status: ProductStatus) {
    const count = selectedIds.length;
    selectedIds.forEach((id) => dispatch(updateProductStatus({ id, status })));
    toast.success(
      `${count} product${count !== 1 ? "s" : ""} marked as ${status}`
    );
    setSelectedIds([]);
  }

  function handleBulkDelete() {
    const count = selectedIds.length;
    selectedIds.forEach((id) => dispatch(deleteProduct(id)));
    toast.success(`${count} product${count !== 1 ? "s" : ""} deleted`);
    setSelectedIds([]);
  }

  function openAdd() {
    setEditingProduct(undefined);
    setModalOpen(true);
  }

  function openEdit(product: Product) {
    setEditingProduct(product);
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditingProduct(undefined);
  }

  function clearFilters() {
    setSearch("");
    dispatch(setFilter("all"));
  }

  return (
    <>
      <div className="space-y-4">
        <div className="flex flex-wrap gap-3 sm:items-center">
          <Input
            placeholder="Search products or vendors…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-8 w-full sm:max-w-xs"
          />

          <Select
            value={filter}
            onValueChange={(value) =>
              dispatch(setFilter((value ?? "all") as ProductsFilter))
            }
          >
            <SelectTrigger className="w-36">
              <SelectValue placeholder="All statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="archived">Archived</SelectItem>
            </SelectContent>
          </Select>

          <span className="text-sm text-muted-foreground sm:ml-auto">
            {filtered.length} product{filtered.length !== 1 ? "s" : ""}
          </span>

          <Button size="sm" onClick={openAdd} className="gap-1.5">
            <Plus className="h-4 w-4" />
            Add Product
          </Button>
        </div>

        {someSelected && (
          <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/50 px-4 py-2">
            <span className="text-sm font-medium">
              {selectedIds.length} selected
            </span>

            <DropdownMenu>
              <DropdownMenuTrigger className="ml-2 inline-flex h-8 items-center gap-1.5 rounded-md border border-input bg-background px-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground focus-visible:outline-none">
                Bulk actions
                <ChevronDown className="h-3.5 w-3.5" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="min-w-44">
                <DropdownMenuItem onClick={() => handleBulkStatus("active")}>
                  Mark as Active
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleBulkStatus("draft")}>
                  Mark as Draft
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  variant="destructive"
                  onClick={handleBulkDelete}
                >
                  Delete selected
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              variant="ghost"
              size="sm"
              className="ml-auto"
              onClick={() => setSelectedIds([])}
            >
              Clear selection
            </Button>
          </div>
        )}

        <div className="rounded-lg border border-border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10">
                  <Checkbox
                    checked={allSelected}
                    indeterminate={someSelected && !allSelected}
                    onCheckedChange={toggleSelectAll}
                    aria-label="Select all"
                  />
                </TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Inventory</TableHead>
                <TableHead>Vendor</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="w-10" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="py-16">
                    <div className="flex flex-col items-center gap-3">
                      <PackageSearch className="h-12 w-12 text-muted-foreground/40" />
                      <div className="text-center">
                        <p className="font-medium">No products found</p>
                        <p className="mt-0.5 text-sm text-muted-foreground">
                          Try adjusting your search or filter
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={clearFilters}
                      >
                        Clear filters
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((product) => {
                  const { variant, className } = statusStyles[product.status];
                  const isSelected = selectedIds.includes(product.id);
                  return (
                    <TableRow
                      key={product.id}
                      data-state={isSelected ? "selected" : undefined}
                    >
                      <TableCell>
                        <Checkbox
                          checked={isSelected}
                          onCheckedChange={() => toggleSelectOne(product.id)}
                          aria-label={`Select ${product.title}`}
                        />
                      </TableCell>
                      <TableCell className="font-medium">
                        {product.title}
                      </TableCell>
                      <TableCell>
                        <Badge variant={variant} className={className}>
                          {product.status}
                        </Badge>
                      </TableCell>
                      <TableCell>${product.price.toFixed(2)}</TableCell>
                      <TableCell>{product.inventory}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {product.vendor}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(product.createdAt).toLocaleDateString(
                          "en-US",
                          {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          }
                        )}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openEdit(product)}
                          aria-label={`Edit ${product.title}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <ProductFormModal
        open={modalOpen}
        onClose={closeModal}
        product={editingProduct}
      />
    </>
  );
}
