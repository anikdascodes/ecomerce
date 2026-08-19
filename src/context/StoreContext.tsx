"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";
import {
  Product,
  CartItem,
  Size,
  CurrencyCode,
  Order,
  OrderStatus,
} from "@/types";
import { PRODUCTS } from "@/data/products";
import { INITIAL_ORDERS } from "@/data/orders";
import { PromoCode, VALID_PROMO_CODES } from "@/lib/utils";
import { useToast } from "@/context/ToastContext";

interface StoreContextType {
  // Products
  products: Product[];
  getProductBySlug: (slug: string) => Product | undefined;
  getProductById: (id: string) => Product | undefined;
  updateProductStock: (productId: string, size: Size, newStock: number) => void;
  updateProduct: (product: Product) => void;
  addProduct: (product: Product) => void;

  // Cart
  cart: CartItem[];
  addToCart: (
    product: Product,
    colorName: string,
    colorHex: string,
    size: Size,
    quantity?: number,
    image?: string
  ) => boolean;
  updateCartQuantity: (itemId: string, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;

  // Wishlist
  wishlist: string[]; // productIds
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  wishlistCount: number;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;

  // Currency
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;

  // Promo Code
  appliedPromo: PromoCode | null;
  applyPromoCode: (code: string) => boolean;
  removePromoCode: () => void;

  // Quick View
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;

  // Demo Switcher / Role
  demoRole: "customer" | "admin";
  setDemoRole: (role: "customer" | "admin") => void;

  // Orders
  orders: Order[];
  addOrder: (order: Omit<Order, "id" | "orderNumber" | "createdAt" | "status">) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus, trackingNumber?: string) => void;
  getOrderById: (orderId: string) => Order | undefined;

  // Global Demo Reset
  resetDemoData: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const STORAGE_KEYS = {
  PRODUCTS: "aura_fashion_products_v1",
  CART: "aura_fashion_cart_v1",
  WISHLIST: "aura_fashion_wishlist_v1",
  CURRENCY: "aura_fashion_currency_v1",
  PROMO: "aura_fashion_promo_v1",
  ROLE: "aura_fashion_role_v1",
  ORDERS: "aura_fashion_orders_v1",
};

export function StoreProvider({ children }: { children: ReactNode }) {
  const { showToast } = useToast();
  const [mounted, setMounted] = useState(false);

  // States
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [currency, setCurrencyState] = useState<CurrencyCode>("USD");
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null);
  const [demoRole, setDemoRoleState] = useState<"customer" | "admin">("customer");
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);

  // UI state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Hydrate from localStorage on client mount
  useEffect(() => {
    try {
      const savedProducts = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
      if (savedProducts) setProducts(JSON.parse(savedProducts));

      const savedCart = localStorage.getItem(STORAGE_KEYS.CART);
      if (savedCart) setCart(JSON.parse(savedCart));

      const savedWishlist = localStorage.getItem(STORAGE_KEYS.WISHLIST);
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));

      const savedCurrency = localStorage.getItem(STORAGE_KEYS.CURRENCY) as CurrencyCode;
      if (savedCurrency) setCurrencyState(savedCurrency);

      const savedPromo = localStorage.getItem(STORAGE_KEYS.PROMO);
      if (savedPromo) setAppliedPromo(JSON.parse(savedPromo));

      const savedRole = localStorage.getItem(STORAGE_KEYS.ROLE) as "customer" | "admin";
      if (savedRole) setDemoRoleState(savedRole);

      const savedOrders = localStorage.getItem(STORAGE_KEYS.ORDERS);
      if (savedOrders) setOrders(JSON.parse(savedOrders));
    } catch {
      // Fallback gracefully if storage is disabled/blocked
    }
    setMounted(true);
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
      localStorage.setItem(STORAGE_KEYS.CURRENCY, currency);
      localStorage.setItem(STORAGE_KEYS.ROLE, demoRole);
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
      if (appliedPromo) {
        localStorage.setItem(STORAGE_KEYS.PROMO, JSON.stringify(appliedPromo));
      } else {
        localStorage.removeItem(STORAGE_KEYS.PROMO);
      }
    } catch {
      // Ignore storage errors
    }
  }, [mounted, products, cart, wishlist, currency, appliedPromo, demoRole, orders]);

  // Product Getters
  const getProductBySlug = useCallback(
    (slug: string) => products.find((p) => p.slug === slug),
    [products]
  );

  const getProductById = useCallback(
    (id: string) => products.find((p) => p.id === id),
    [products]
  );

  const updateProductStock = useCallback(
    (productId: string, size: Size, newStock: number) => {
      setProducts((prev) =>
        prev.map((prod) => {
          if (prod.id !== productId) return prod;
          return {
            ...prod,
            sizes: prod.sizes.map((s) => (s.size === size ? { ...s, stock: Math.max(0, newStock) } : s)),
          };
        })
      );
      showToast(`Stock updated for ${size}`, "info");
    },
    [showToast]
  );

  const updateProduct = useCallback((updated: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  }, []);

  const addProduct = useCallback((newProd: Product) => {
    setProducts((prev) => [newProd, ...prev]);
  }, []);

  // Cart operations
  const addToCart = useCallback(
    (
      product: Product,
      colorName: string,
      colorHex: string,
      size: Size,
      quantity = 1,
      image?: string
    ): boolean => {
      const sizeStockObj = product.sizes.find((s) => s.size === size);
      const availableStock = sizeStockObj ? sizeStockObj.stock : 0;

      if (availableStock <= 0) {
        showToast(`Sorry, size ${size} is currently sold out.`, "error");
        return false;
      }

      const itemId = `${product.id}-${colorName.replace(/\s+/g, "-")}-${size}`;
      const defaultImg =
        image ||
        product.colors.find((c) => c.name === colorName)?.images[0] ||
        product.colors[0].images[0];

      setCart((prev) => {
        const existing = prev.find((item) => item.id === itemId);
        if (existing) {
          const newQty = Math.min(existing.quantity + quantity, availableStock);
          return prev.map((item) =>
            item.id === itemId ? { ...item, quantity: newQty } : item
          );
        } else {
          return [
            ...prev,
            {
              id: itemId,
              productId: product.id,
              name: product.name,
              slug: product.slug,
              price: product.price,
              colorName,
              colorHex,
              size,
              image: defaultImg,
              quantity: Math.min(quantity, availableStock),
              maxStock: availableStock,
            },
          ];
        }
      });

      showToast(`Added ${product.name} (${colorName}, Size ${size}) to Bag`, "success");
      setIsCartOpen(true);
      return true;
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== itemId));
    } else {
      setCart((prev) =>
        prev.map((item) =>
          item.id === itemId ? { ...item, quantity: Math.min(quantity, item.maxStock) } : item
        )
      );
    }
  }, []);

  const removeFromCart = useCallback(
    (itemId: string) => {
      setCart((prev) => prev.filter((item) => item.id !== itemId));
      showToast("Item removed from Bag", "info");
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  // Wishlist operations
  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast("Removed from Wishlist", "info");
          return prev.filter((id) => id !== productId);
        } else {
          const prod = products.find((p) => p.id === productId);
          showToast(`Saved "${prod?.name || 'Item'}" to Wishlist`, "success");
          return [...prev, productId];
        }
      });
    },
    [products, showToast]
  );

  const isInWishlist = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);
  const wishlistCount = wishlist.length;

  // Currency
  const setCurrency = useCallback(
    (c: CurrencyCode) => {
      setCurrencyState(c);
      showToast(`Currency changed to ${c}`, "info");
    },
    [showToast]
  );

  // Demo Role
  const setDemoRole = useCallback(
    (role: "customer" | "admin") => {
      setDemoRoleState(role);
      showToast(`Switched view to ${role.toUpperCase()}`, "info");
    },
    [showToast]
  );

  // Promo Code
  const applyPromoCode = useCallback(
    (code: string): boolean => {
      const clean = code.trim().toUpperCase();
      const promo = VALID_PROMO_CODES[clean];
      if (!promo) {
        showToast("Invalid promo code. Try VOGUE20 or ATELIER15", "error");
        return false;
      }
      if (cartSubtotal < promo.minOrder) {
        showToast(`Minimum order for code ${clean} is $${promo.minOrder}`, "error");
        return false;
      }
      setAppliedPromo(promo);
      showToast(`Promo "${clean}" applied! (${promo.description})`, "success");
      return true;
    },
    [cartSubtotal, showToast]
  );

  const removePromoCode = useCallback(() => {
    setAppliedPromo(null);
    showToast("Promo code removed", "info");
  }, [showToast]);

  // Orders
  const addOrder = useCallback(
    (orderData: Omit<Order, "id" | "orderNumber" | "createdAt" | "status">): Order => {
      const randomNum = Math.floor(10000 + Math.random() * 90000);
      const newOrder: Order = {
        ...orderData,
        id: `ord-${Date.now()}`,
        orderNumber: `AUR-${randomNum}`,
        createdAt: new Date().toISOString(),
        status: "processing",
        estimatedDelivery: "3-5 Business Days",
      };

      setOrders((prev) => [newOrder, ...prev]);

      // Deduct product stock in store
      setProducts((prev) =>
        prev.map((prod) => {
          const matchingItems = orderData.items.filter((item) => item.productId === prod.id);
          if (matchingItems.length === 0) return prod;

          let updatedSizes = [...prod.sizes];
          for (const item of matchingItems) {
            updatedSizes = updatedSizes.map((s) =>
              s.size === item.size ? { ...s, stock: Math.max(0, s.stock - item.quantity) } : s
            );
          }
          return { ...prod, sizes: updatedSizes };
        })
      );

      clearCart();
      return newOrder;
    },
    [clearCart]
  );

  const updateOrderStatus = useCallback(
    (orderId: string, status: OrderStatus, trackingNumber?: string) => {
      setOrders((prev) =>
        prev.map((ord) => {
          if (ord.id !== orderId) return ord;
          return {
            ...ord,
            status,
            trackingNumber: trackingNumber || ord.trackingNumber,
          };
        })
      );
      showToast(`Order status changed to ${status.toUpperCase()}`, "success");
    },
    [showToast]
  );

  const getOrderById = useCallback(
    (orderId: string) => orders.find((o) => o.id === orderId || o.orderNumber === orderId),
    [orders]
  );

  // Global Reset
  const resetDemoData = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEYS.PRODUCTS);
      localStorage.removeItem(STORAGE_KEYS.CART);
      localStorage.removeItem(STORAGE_KEYS.WISHLIST);
      localStorage.removeItem(STORAGE_KEYS.CURRENCY);
      localStorage.removeItem(STORAGE_KEYS.PROMO);
      localStorage.removeItem(STORAGE_KEYS.ROLE);
      localStorage.removeItem(STORAGE_KEYS.ORDERS);
    } catch {
      // ignore
    }
    setProducts(PRODUCTS);
    setCart([]);
    setWishlist([]);
    setCurrencyState("USD");
    setAppliedPromo(null);
    setDemoRoleState("customer");
    setOrders(INITIAL_ORDERS);
    showToast("Demo store data reset to pristine defaults!", "info", "DEMO RESET");
  }, [showToast]);

  return (
    <StoreContext.Provider
      value={{
        products,
        getProductBySlug,
        getProductById,
        updateProductStock,
        updateProduct,
        addProduct,
        cart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartSubtotal,
        isCartOpen,
        setIsCartOpen,
        wishlist,
        toggleWishlist,
        isInWishlist,
        wishlistCount,
        isWishlistOpen,
        setIsWishlistOpen,
        currency,
        setCurrency,
        appliedPromo,
        applyPromoCode,
        removePromoCode,
        quickViewProduct,
        setQuickViewProduct,
        demoRole,
        setDemoRole,
        orders,
        addOrder,
        updateOrderStatus,
        getOrderById,
        resetDemoData,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
}
