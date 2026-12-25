"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { PRODUCTS, type Product } from "@/data/catalog";

const STORAGE_KEY = "kti_catalog_products_v1";

interface ProductStoreValue {
  products: Product[];
  hydrated: boolean;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  resetCatalog: () => void;
}

const ProductStoreContext = createContext<ProductStoreValue | null>(null);

export function ProductStoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Product[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProducts(parsed);
        }
      }
    } catch {
      // fallback to default catalog
    } finally {
      setHydrated(true);
    }
  }, []);

  const persist = (next: Product[]) => {
    setProducts(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  };

  const addProduct = (product: Product) => {
    persist([product, ...products]);
  };

  const updateProduct = (updated: Product) => {
    persist(products.map((item) => (item.id === updated.id ? updated : item)));
  };

  const deleteProduct = (id: string) => {
    persist(products.filter((item) => item.id !== id));
  };

  const resetCatalog = () => {
    setProducts(PRODUCTS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <ProductStoreContext.Provider
      value={{
        products,
        hydrated,
        addProduct,
        updateProduct,
        deleteProduct,
        resetCatalog,
      }}
    >
      {children}
    </ProductStoreContext.Provider>
  );
}

export function useProductStore(): ProductStoreValue {
  const ctx = useContext(ProductStoreContext);
  if (!ctx) {
    throw new Error("useProductStore must be used inside ProductStoreProvider");
  }
  return ctx;
}
