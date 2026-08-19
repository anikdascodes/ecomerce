"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/utils";
import {
  TrendingUp,
  Package,
  ShoppingBag,
  Users,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  Layers,
} from "lucide-react";

export default function AdminDashboardPage() {
  const { products, orders, currency, updateOrderStatus } = useStore();

  // Metrics calculations
  const totalRevenue = orders.reduce((sum, ord) => sum + ord.total, 0);
  const totalOrdersCount = orders.length;
  const averageOrderValue = totalOrdersCount > 0 ? totalRevenue / totalOrdersCount : 0;

  // Low stock alerts
  const lowStockItems = products
    .flatMap((p) =>
      p.sizes.map((s) => ({
        product: p,
        size: s.size,
        stock: s.stock,
      }))
    )
    .filter((item) => item.stock <= 3);

  const statusColors: Record<string, string> = {
    processing: "bg-amber-500/10 text-amber-500 border-amber-500/30",
    tailoring: "bg-blue-500/10 text-blue-500 border-blue-500/30",
    shipped: "bg-purple-500/10 text-purple-500 border-purple-500/30",
    delivered: "bg-emerald-500/10 text-emerald-500 border-emerald-500/30",
    cancelled: "bg-red-500/10 text-red-500 border-red-500/30",
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white pb-24">
      {/* Admin Header */}
      <div className="bg-zinc-900 border-b border-zinc-800 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-amber-400 font-bold mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Merchant Executive Suite</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight">
              AURA Atelier Store Management
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/admin/products"
              className="bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl border border-zinc-700 transition-colors flex items-center gap-1.5"
            >
              <Package className="w-4 h-4" />
              <span>Manage Inventory</span>
            </Link>
            <Link
              href="/admin/orders"
              className="bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-bold px-4 py-2.5 rounded-xl transition-colors flex items-center gap-1.5"
            >
              <Layers className="w-4 h-4" />
              <span>Fulfill Orders</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* KPI Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Revenue */}
          <div className="bg-zinc-900/70 border border-zinc-800 p-5 rounded-2xl shadow-xs">
            <div className="flex items-center justify-between text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <span>Gross Sales</span>
              <TrendingUp className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-2xl font-bold text-white">
              {formatPrice(totalRevenue, currency)}
            </p>
            <span className="text-[11px] text-emerald-400 font-semibold mt-1 inline-block">
              +18.4% vs last fashion cycle
            </span>
          </div>

          {/* Total Orders */}
          <div className="bg-zinc-900/70 border border-zinc-800 p-5 rounded-2xl shadow-xs">
            <div className="flex items-center justify-between text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <span>Client Orders</span>
              <ShoppingBag className="w-4 h-4 text-amber-400" />
            </div>
            <p className="text-2xl font-bold text-white">{totalOrdersCount}</p>
            <span className="text-[11px] text-zinc-400 font-medium mt-1 inline-block">
              {orders.filter((o) => o.status === "processing" || o.status === "tailoring").length} orders in tailoring
            </span>
          </div>

          {/* AOV */}
          <div className="bg-zinc-900/70 border border-zinc-800 p-5 rounded-2xl shadow-xs">
            <div className="flex items-center justify-between text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <span>Average Order Value</span>
              <Sparkles className="w-4 h-4 text-purple-400" />
            </div>
            <p className="text-2xl font-bold text-white">
              {formatPrice(averageOrderValue, currency)}
            </p>
            <span className="text-[11px] text-zinc-400 font-medium mt-1 inline-block">
              High-converting luxury basket
            </span>
          </div>

          {/* Active SKUs */}
          <div className="bg-zinc-900/70 border border-zinc-800 p-5 rounded-2xl shadow-xs">
            <div className="flex items-center justify-between text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <span>Catalog Pieces</span>
              <Package className="w-4 h-4 text-cyan-400" />
            </div>
            <p className="text-2xl font-bold text-white">{products.length} Garments</p>
            <span className="text-[11px] text-amber-400 font-medium mt-1 inline-block">
              {lowStockItems.length} low stock size alerts
            </span>
          </div>
        </div>

        {/* 2-Column Section: Recent Orders & Stock Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Recent Orders Table (8 cols) */}
          <div className="lg:col-span-8 bg-zinc-900/70 border border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-serif text-xl font-bold text-white">
                  Recent Client Transactions
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Live orders placed through Stripe sandbox & COD.
                </p>
              </div>
              <Link
                href="/admin/orders"
                className="text-xs text-amber-400 hover:underline font-semibold flex items-center gap-1"
              >
                <span>View All Orders</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="text-zinc-500 font-semibold uppercase tracking-wider border-b border-zinc-800">
                  <tr>
                    <th className="py-3 px-3">Order Ref</th>
                    <th className="py-3 px-3">Client</th>
                    <th className="py-3 px-3">Garments</th>
                    <th className="py-3 px-3">Total</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/60 text-zinc-300">
                  {orders.slice(0, 5).map((ord) => (
                    <tr key={ord.id} className="hover:bg-zinc-800/40 transition-colors">
                      <td className="py-3.5 px-3 font-mono font-bold text-white">
                        {ord.orderNumber}
                      </td>
                      <td className="py-3.5 px-3">
                        <p className="font-medium text-white">
                          {ord.customer.firstName} {ord.customer.lastName}
                        </p>
                        <p className="text-[10px] text-zinc-500 truncate max-w-[120px]">
                          {ord.customer.email}
                        </p>
                      </td>
                      <td className="py-3.5 px-3 text-zinc-400">
                        {ord.items.length} item{ord.items.length > 1 ? "s" : ""}
                      </td>
                      <td className="py-3.5 px-3 font-bold text-white">
                        {formatPrice(ord.total, currency)}
                      </td>
                      <td className="py-3.5 px-3">
                        <span
                          className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border ${
                            statusColors[ord.status] || "bg-zinc-800 text-zinc-300 border-zinc-700"
                          }`}
                        >
                          {ord.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-right">
                        <Link
                          href={`/order-success/${ord.id}`}
                          className="text-xs text-amber-400 hover:text-white underline font-semibold"
                        >
                          Details
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Low Stock Alerts (4 cols) */}
          <div className="lg:col-span-4 bg-zinc-900/70 border border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                <h3 className="font-serif text-lg font-bold text-white">
                  Inventory Alerts
                </h3>
              </div>
              <Link
                href="/admin/products"
                className="text-xs text-amber-400 hover:underline"
              >
                Matrix
              </Link>
            </div>

            <div className="space-y-3">
              {lowStockItems.slice(0, 5).map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-2xl bg-zinc-800/40 border border-zinc-800"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative w-10 h-12 rounded-lg overflow-hidden bg-zinc-800 shrink-0">
                      <Image
                        src={item.product.colors[0].images[0]}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white truncate">
                        {item.product.name}
                      </p>
                      <p className="text-[10px] text-zinc-400">
                        Size: <strong className="text-zinc-200">{item.size}</strong>
                      </p>
                    </div>
                  </div>

                  <span className="text-xs font-bold text-rose-400 shrink-0 bg-rose-950/40 border border-rose-800/40 px-2 py-0.5 rounded-md">
                    {item.stock === 0 ? "Sold Out" : `${item.stock} left`}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/admin/products"
                className="w-full bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                <span>Adjust Stock in Matrix Manager</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
