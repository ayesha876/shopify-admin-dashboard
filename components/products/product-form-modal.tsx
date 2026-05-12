"use client";

import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useAppDispatch } from "@/lib/store";
import {
  addProduct,
  updateProduct,
  deleteProduct,
} from "@/lib/features/productsSlice";
import type { Product } from "@/types/product";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const schema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  price: z.number().positive("Price must be greater than 0"),
  inventory: z
    .number()
    .int("Inventory must be a whole number")
    .min(0, "Inventory cannot be negative"),
  vendor: z.string().min(1, "Vendor is required"),
  status: z.enum(["active", "draft", "archived"]),
});

type FormValues = z.infer<typeof schema>;

const defaultValues: FormValues = {
  title: "",
  price: 0,
  inventory: 0,
  vendor: "",
  status: "draft",
};

interface ProductFormModalProps {
  open: boolean;
  onClose: () => void;
  product?: Product;
}

export default function ProductFormModal({
  open,
  onClose,
  product,
}: ProductFormModalProps) {
  const dispatch = useAppDispatch();
  const isEdit = Boolean(product);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  useEffect(() => {
    if (open) {
      reset(
        product
          ? {
              title: product.title,
              price: product.price,
              inventory: product.inventory,
              vendor: product.vendor,
              status: product.status,
            }
          : defaultValues
      );
    }
  }, [open, product, reset]);

  function onSubmit(values: FormValues) {
    if (isEdit && product) {
      dispatch(updateProduct({ id: product.id, ...values }));
      toast.success("Product updated successfully");
    } else {
      dispatch(addProduct(values));
      toast.success("Product added successfully");
    }
    onClose();
  }

  function handleDelete() {
    if (!product) return;
    dispatch(deleteProduct(product.id));
    toast.success("Product deleted successfully");
    onClose();
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) onClose();
      }}
    >
      <DialogContent className="sm:max-w-lg" showCloseButton>
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit Product" : "Add Product"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              placeholder="e.g. Classic White T-Shirt"
              {...register("title")}
            />
            {errors.title && (
              <p className="text-xs text-destructive">{errors.title.message}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="price">Price ($)</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                {...register("price", { valueAsNumber: true })}
              />
              {errors.price && (
                <p className="text-xs text-destructive">
                  {errors.price.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="inventory">Inventory</Label>
              <Input
                id="inventory"
                type="number"
                step="1"
                min="0"
                placeholder="0"
                {...register("inventory", { valueAsNumber: true })}
              />
              {errors.inventory && (
                <p className="text-xs text-destructive">
                  {errors.inventory.message}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="vendor">Vendor</Label>
            <Input
              id="vendor"
              placeholder="e.g. BasicWear Co."
              {...register("vendor")}
            />
            {errors.vendor && (
              <p className="text-xs text-destructive">
                {errors.vendor.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="status">Status</Label>
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <Select
                  value={field.value}
                  onValueChange={(value) => field.onChange(value)}
                >
                  <SelectTrigger id="status" className="w-full">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
            {errors.status && (
              <p className="text-xs text-destructive">
                {errors.status.message}
              </p>
            )}
          </div>

          <DialogFooter>
            {isEdit && (
              <Button
                type="button"
                variant="destructive"
                onClick={handleDelete}
                className="mr-auto"
              >
                Delete
              </Button>
            )}
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isEdit ? "Save Changes" : "Add Product"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
