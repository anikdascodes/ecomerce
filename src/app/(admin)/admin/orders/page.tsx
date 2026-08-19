"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/utils";
import { OrderStatus, Order } from "@/types";
import {
  ArrowLeft,
  Search,
  CheckCircle2,
  Truck,
  Sparkles,
  MapPin,
  Clock,
  ExternalLink,
  ChevronDown,
  Layers,
} from "lucide-react";
import { useToast } from "@/context/ToastContext";

export default function AdminOrdersPage() {
  const { orders, updateOrderStatus, currency } = useStore();
  const { showToast } = useToast();

  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [editingTrackingId, setEditingTrackingId] = useState<string | null>(null);
  const [trackingInput, setTrackingInput] = useState("");

  const filteredOrders = orders.filter((ord) => {
    if (selectedStatusFilter !== "all" && ord.status !== selectedStatusFilter) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match =
        ord.orderNumber.toLowerCase().includes(q) ||
        ord.customer.email.toLowerCase().includes(q) ||
        ord.customer.firstName.toLowerCase().includes(q) ||
        ord.customer.lastName.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    updateOrderStatus(orderId, newStatus);
  };

  const handleSaveTracking = (orderId: string) => {
    const currentOrder = orders.find((o) => o.id === orderId);
    if (currentOrder) {
      updateOrderStatus(orderId, currentOrder.status, trackingInput.trim());
      setEditingTrackingId(null);
      setTrackingInput("");
      showToast("Tracking courier reference updated!", "info");
    }
  };

  const statusOptions: OrderStatus[] = [
    "processing",
    "tailoring",
    "shipped",
    "delivered",
    "cancelled",
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-white pb-24">
      {/* Header */}
      <div className="bg-zinc-900 border-b border-zinc-800 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 font-semibold mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Executive Suite</span>
          </Link>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight">
            Order Fulfillment & Client Logistics
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Update order fulfillment stages, assign DHL/FedEx tracking codes, and manage client dispatches.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        {/* Filters & Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Status Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 sm:pb-0">
            {["all", "processing", "tailoring", "shipped", "delivered"].map((status) => (
              <button
                key={status}
                onClick={() => setSelectedStatusFilter(status)}
                className={`text-xs uppercase tracking-wider font-semibold px-3.5 py-2 rounded-xl transition-all capitalize whitespace-nowrap ${
                  selectedStatusFilter === status
                    ? "bg-white text-zinc-950 shadow-sm"
                    : "bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800"
                }`}
              >
                {status} ({status === "all" ? orders.length : orders.filter((o) => o.status === status).length})
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-2xl px-3.5 py-2 w-full sm:w-72">
            <Search className="w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search by order # or client name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-xs text-white placeholder:text-zinc-500 focus:outline-none flex-1"
            />
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {filteredOrders.length === 0 ? (
            <div className="py-16 text-center bg-zinc-900/40 rounded-3xl border border-zinc-800">
              <Layers className="w-8 h-8 text-zinc-500 mx-auto mb-2" />
              <p className="text-sm text-zinc-400">No client orders found for this filter.</p>
            </div>
          ) : (
            filteredOrders.map((order) => (
              <div
                key={order.id}
                className="bg-zinc-900/80 border border-zinc-800 rounded-3xl p-5 sm:p-6 shadow-xs space-y-4"
              >
                {/* Order Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800">
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-sm text-amber-400 bg-amber-500/10 px-3 py-1 rounded-xl border border-amber-500/20">
                      {order.orderNumber}
                    </span>
                    <span className="text-xs text-zinc-400">
                      {new Date(order.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    {/* Status Select */}
                    <div className="relative">
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value as OrderStatus)}
                        className="bg-zinc-800 text-white text-xs font-bold py-1.5 px-3 rounded-xl border border-zinc-700 focus:outline-none cursor-pointer appearance-none pr-7 uppercase"
                      >
                        {statusOptions.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-zinc-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>

                    <Link
                      href={`/order-success/${order.id}`}
                      className="text-xs text-zinc-400 hover:text-white p-1.5 rounded-lg hover:bg-zinc-800 transition-colors flex items-center gap-1"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Client View</span>
                    </Link>
                  </div>
                </div>

                {/* Body Details */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start text-xs">
                  {/* Client & Destination (4 cols) */}
                  <div className="md:col-span-4 space-y-1.5 text-zinc-400">
                    <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-1">
                      Client Contact & Address
                    </h4>
                    <p className="text-white font-medium">
                      {order.customer.firstName} {order.customer.lastName}
                    </p>
                    <p>{order.customer.email}</p>
                    <p>{order.customer.phone}</p>
                    <p className="pt-1 text-zinc-300">
                      {order.customer.address}, {order.customer.city}, {order.customer.state} {order.customer.postalCode}
                    </p>
                  </div>

                  {/* Garments (5 cols) */}
                  <div className="md:col-span-5 space-y-2">
                    <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-1">
                      Ordered Garments ({order.items.length})
                    </h4>
                    {order.items.map((item) => (
                      <div key={item.id} className="flex items-center gap-2.5">
                        <div className="relative w-9 h-11 rounded-lg overflow-hidden bg-zinc-800 shrink-0">
                          <Image src={item.image} alt={item.name} fill className="object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-white truncate">{item.name}</p>
                          <p className="text-[10px] text-zinc-400">
                            {item.colorName} • Size {item.size} • Qty {item.quantity}
                          </p>
                        </div>
                        <span className="font-bold text-zinc-200">
                          {formatPrice(item.price * item.quantity, currency)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Financial & Tracking (3 cols) */}
                  <div className="md:col-span-3 space-y-2 text-right md:border-l md:border-zinc-800 md:pl-4">
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold block">
                        Total Paid ({order.paymentMethod.replace("_", " ")})
                      </span>
                      <span className="text-base font-bold text-emerald-400 block">
                        {formatPrice(order.total, currency)}
                      </span>
                    </div>

                    {/* Tracking number display & edit */}
                    <div className="pt-2">
                      <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold block mb-1">
                        Tracking Number
                      </span>
                      {editingTrackingId === order.id ? (
                        <div className="flex items-center gap-1 mt-1 justify-end">
                          <input
                            type="text"
                            value={trackingInput}
                            onChange={(e) => setTrackingInput(e.target.value)}
                            placeholder="e.g. DHL-8921-US"
                            className="bg-zinc-800 text-xs p-1.5 rounded-lg border border-zinc-700 w-32 text-white"
                          />
                          <button
                            onClick={() => handleSaveTracking(order.id)}
                            className="bg-amber-500 text-zinc-950 font-bold px-2 py-1.5 rounded-lg text-[10px]"
                          >
                            Save
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-end gap-1">
                          <span className="font-mono text-zinc-300">
                            {order.trackingNumber || "Not Assigned"}
                          </span>
                          <button
                            onClick={() => {
                              setEditingTrackingId(order.id);
                              setTrackingInput(order.trackingNumber || "");
                            }}
                            className="text-[10px] text-amber-400 hover:underline ml-1"
                          >
                            Edit
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
