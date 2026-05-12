import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Product, ProductStatus } from "@/types/product";

const mockProducts: Product[] = [
  {
    id: "prod_001",
    title: "Classic White T-Shirt",
    status: "active",
    price: 29.99,
    inventory: 142,
    vendor: "BasicWear Co.",
    createdAt: "2024-01-15T08:00:00Z",
  },
  {
    id: "prod_002",
    title: "Slim Fit Chinos",
    status: "active",
    price: 64.99,
    inventory: 87,
    vendor: "Urban Threads",
    createdAt: "2024-01-20T09:30:00Z",
  },
  {
    id: "prod_003",
    title: "Leather Crossbody Bag",
    status: "active",
    price: 119.00,
    inventory: 34,
    vendor: "Craft Leather Co.",
    createdAt: "2024-02-01T11:00:00Z",
  },
  {
    id: "prod_004",
    title: "Minimalist Watch",
    status: "active",
    price: 189.99,
    inventory: 23,
    vendor: "TimePiece Studio",
    createdAt: "2024-02-08T14:00:00Z",
  },
  {
    id: "prod_005",
    title: "Canvas Sneakers",
    status: "active",
    price: 54.99,
    inventory: 210,
    vendor: "Sole Society",
    createdAt: "2024-02-14T10:00:00Z",
  },
  {
    id: "prod_006",
    title: "Wool Blend Coat",
    status: "draft",
    price: 249.00,
    inventory: 0,
    vendor: "Northern Wear",
    createdAt: "2024-02-20T16:00:00Z",
  },
  {
    id: "prod_007",
    title: "Ceramic Pour-Over Set",
    status: "active",
    price: 74.99,
    inventory: 58,
    vendor: "Brew & Co.",
    createdAt: "2024-03-01T08:30:00Z",
  },
  {
    id: "prod_008",
    title: "Bamboo Cutting Board",
    status: "draft",
    price: 34.99,
    inventory: 0,
    vendor: "Kitchen Essentials",
    createdAt: "2024-03-05T12:00:00Z",
  },
  {
    id: "prod_009",
    title: "Scented Soy Candle",
    status: "active",
    price: 22.00,
    inventory: 305,
    vendor: "Luminary Labs",
    createdAt: "2024-03-10T09:00:00Z",
  },
  {
    id: "prod_010",
    title: "Wireless Charging Pad",
    status: "archived",
    price: 39.99,
    inventory: 0,
    vendor: "TechBase",
    createdAt: "2024-03-15T15:00:00Z",
  },
  {
    id: "prod_011",
    title: "Linen Throw Pillow",
    status: "active",
    price: 44.99,
    inventory: 76,
    vendor: "Home Textiles Co.",
    createdAt: "2024-03-20T11:30:00Z",
  },
  {
    id: "prod_012",
    title: "Stainless Steel Tumbler",
    status: "active",
    price: 32.00,
    inventory: 189,
    vendor: "HydroHome",
    createdAt: "2024-04-01T08:00:00Z",
  },
  {
    id: "prod_013",
    title: "Merino Wool Socks (3-Pack)",
    status: "draft",
    price: 27.99,
    inventory: 0,
    vendor: "BasicWear Co.",
    createdAt: "2024-04-08T10:00:00Z",
  },
  {
    id: "prod_014",
    title: "Yoga Mat Pro",
    status: "archived",
    price: 89.00,
    inventory: 0,
    vendor: "FitLife Gear",
    createdAt: "2024-04-12T13:00:00Z",
  },
  {
    id: "prod_015",
    title: "Polarized Sunglasses",
    status: "active",
    price: 95.00,
    inventory: 62,
    vendor: "VisionWear",
    createdAt: "2024-04-18T09:30:00Z",
  },
];

export type ProductsFilter = "all" | ProductStatus;

interface ProductsState {
  items: Product[];
  filter: ProductsFilter;
}

const initialState: ProductsState = {
  items: mockProducts,
  filter: "all",
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setFilter(state, action: PayloadAction<ProductsFilter>) {
      state.filter = action.payload;
    },
    updateProductStatus(
      state,
      action: PayloadAction<{ id: string; status: ProductStatus }>
    ) {
      const product = state.items.find((p) => p.id === action.payload.id);
      if (product) {
        product.status = action.payload.status;
      }
    },
    updateProduct(state, action: PayloadAction<Partial<Product> & { id: string }>) {
      const index = state.items.findIndex((p) => p.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...action.payload };
      }
    },
    addProduct(
      state,
      action: PayloadAction<Omit<Product, "id" | "createdAt">>
    ) {
      state.items.unshift({
        ...action.payload,
        id: `prod_${Date.now()}`,
        createdAt: new Date().toISOString(),
      });
    },
    deleteProduct(state, action: PayloadAction<string>) {
      state.items = state.items.filter((p) => p.id !== action.payload);
    },
  },
});

export const {
  setFilter,
  updateProductStatus,
  updateProduct,
  addProduct,
  deleteProduct,
} = productsSlice.actions;

export default productsSlice.reducer;
