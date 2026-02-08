"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import {
  Product,
  CartItem,
  Order,
  getProducts,
  getCart,
  getOrders,
  addToCart as addToCartStorage,
  updateCartQuantity as updateCartQtyStorage,
  removeFromCart as removeFromCartStorage,
  clearCart as clearCartStorage,
  addOrder as addOrderStorage,
  addProduct as addProductStorage,
  updateProduct as updateProductStorage,
  deleteProduct as deleteProductStorage,
  searchProducts,
  getProductsByCategory,
} from "@/lib/storage";

interface StoreContextType {
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  cartCount: number;
  refreshProducts: () => void;
  addToCart: (productId: string, quantity?: number) => void;
  updateCartQty: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  placeOrder: (customer: Order["customer"]) => Order;
  addProduct: (product: Omit<Product, "id" | "createdAt">) => Product;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  search: (query: string) => Product[];
  filterByCategory: (category: string) => Product[];
  getProductById: (id: string) => Product | undefined;
}

const StoreContext = createContext<StoreContextType | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    setProducts(getProducts());
    setCart(getCart());
    setOrders(getOrders());
  }, []);

  const refreshProducts = useCallback(() => {
    setProducts(getProducts());
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = useCallback((productId: string, quantity: number = 1) => {
    const updated = addToCartStorage(productId, quantity);
    setCart([...updated]);
  }, []);

  const handleUpdateCartQty = useCallback((productId: string, quantity: number) => {
    const updated = updateCartQtyStorage(productId, quantity);
    setCart([...updated]);
  }, []);

  const handleRemoveFromCart = useCallback((productId: string) => {
    const updated = removeFromCartStorage(productId);
    setCart([...updated]);
  }, []);

  const handleClearCart = useCallback(() => {
    clearCartStorage();
    setCart([]);
  }, []);

  const handlePlaceOrder = useCallback(
    (customer: Order["customer"]) => {
      const cartItems = getCart();
      const prods = getProducts();
      const itemsWithProducts = cartItems.map((item) => ({
        ...item,
        product: prods.find((p) => p.id === item.productId)!,
      }));
      const total = itemsWithProducts.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );
      const order = addOrderStorage({ items: itemsWithProducts, total, customer });
      clearCartStorage();
      setCart([]);
      setOrders(getOrders());
      return order;
    },
    []
  );

  const handleAddProduct = useCallback((product: Omit<Product, "id" | "createdAt">) => {
    const newProduct = addProductStorage(product);
    setProducts(getProducts());
    return newProduct;
  }, []);

  const handleUpdateProduct = useCallback((id: string, updates: Partial<Product>) => {
    updateProductStorage(id, updates);
    setProducts(getProducts());
  }, []);

  const handleDeleteProduct = useCallback((id: string) => {
    deleteProductStorage(id);
    setProducts(getProducts());
  }, []);

  const getProductById = useCallback(
    (id: string) => {
      return products.find((p) => p.id === id);
    },
    [products]
  );

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        orders,
        cartCount,
        refreshProducts,
        addToCart: handleAddToCart,
        updateCartQty: handleUpdateCartQty,
        removeFromCart: handleRemoveFromCart,
        clearCart: handleClearCart,
        placeOrder: handlePlaceOrder,
        addProduct: handleAddProduct,
        updateProduct: handleUpdateProduct,
        deleteProduct: handleDeleteProduct,
        search: searchProducts,
        filterByCategory: getProductsByCategory,
        getProductById,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
}
