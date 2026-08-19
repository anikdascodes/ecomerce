"use client";

import React, { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/utils";
import {
  CheckCircle2,
  Package,
  Truck,
  Sparkles,
  MapPin,
  Clock,
  ArrowRight,
  Download,
  ShieldCheck,
} from "lucide-react";
import { useToast } from "@/context/ToastContext";

export default function OrderSuccessPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const { id } = resolvedParams;

  const { getOrderById, currency } = useStore();
  const { showToast } = useToast();

  const order = getOrderById(id);

  const handleDownloadInvoice = () => {
    showToast(
      `Atelier Invoice #${order?.orderNumber || "AUR-RECEIPT"}.pdf generated!`,
      "info",
      "INVOICE GENERATED"
    );
  };

  if (!order) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 text-center bg-white dark:bg-zinc-950">
        <h2 className="font-serif text-2xl font-bold mb-2">Order Not Found</h2>
        <p className="text-xs text-zinc-500 mb-6">
          We couldn&apos;t retrieve the order details.
        </p>
        <Link
          href="/shop"
          className="bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 font-bold text-xs uppercase px-6 py-3 rounded-full"
        >
          Return to Catalog
        </Link>
      </div>
    );
  }

  const timelineSteps = [
    { title: "Order Confirmed", desc: "Payment authorized via Stripe", icon: CheckCircle2, status: "completed" },
    { title: "Atelier Tailoring & Packing", desc: "Garments steamed & placed in dust bags", icon: Sparkles, status: order.status === "processing" ? "active" : "completed" },
    { title: "In Transit with Courier", desc: order.trackingNumber || "Air courier assignment pending", icon: Truck, status: order.status === "shipped" || order.status === "delivered" ? "completed" : "pending" },
    { title: "Doorstep Delivery", desc: "Signature required on delivery", icon: MapPin, status: order.status === "delivered" ? "completed" : "pending" },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-24">
      {/* Success Banner */}
      <div className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 py-12 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto mb-4 border border-emerald-500/30">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <span className="text-xs uppercase tracking-[0.25em] text-amber-600 dark:text-amber-400 font-bold">
            Order Confirmation
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white mt-1">
            Thank You, {order.customer.firstName}.
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 max-w-md mx-auto mt-2 leading-relaxed">
            Your order has been recorded in the atelier ledger. A confirmation email and tracking link have been dispatched to <strong>{order.customer.email}</strong>.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <span className="bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white text-xs font-mono font-bold px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700">
              Order Ref: {order.orderNumber}
            </span>
            <button
              onClick={handleDownloadInvoice}
              className="flex items-center gap-2 bg-zinc-950 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-bold px-4 py-2 rounded-xl transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Invoice</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Tracking Timeline (7 cols) */}
          <div className="md:col-span-7 bg-white dark:bg-zinc-900 p-6 sm:p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-8">
            <div>
              <h3 className="font-serif text-lg font-bold text-zinc-950 dark:text-white">
                Live Order Fulfillment Progress
              </h3>
              <p className="text-xs text-zinc-500 mt-0.5">
                Estimated Delivery: <strong>{order.estimatedDelivery || "3-5 Business Days"}</strong>
              </p>
            </div>

            {/* Timeline */}
            <div className="relative pl-6 space-y-8 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-zinc-200 dark:before:bg-zinc-800">
              {timelineSteps.map((step, idx) => {
                const Icon = step.icon;
                const isCompleted = step.status === "completed";
                const isActive = step.status === "active";

                return (
                  <div key={idx} className="relative flex items-start gap-4">
                    <div
                      className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center text-xs transition-all ${
                        isCompleted
                          ? "bg-emerald-500 text-white shadow-sm"
                          : isActive
                          ? "bg-amber-400 text-zinc-950 ring-4 ring-amber-400/20 animate-pulse"
                          : "bg-zinc-200 dark:bg-zinc-800 text-zinc-400"
                      }`}
                    >
                      <Icon className="w-3 h-3" />
                    </div>
                    <div className="flex-1">
                      <h4
                        className={`text-xs font-bold ${
                          isCompleted || isActive
                            ? "text-zinc-900 dark:text-white"
                            : "text-zinc-400"
                        }`}
                      >
                        {step.title}
                      </h4>
                      <p className="text-[11px] text-zinc-500 mt-0.5">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Delivery address info */}
            <div className="pt-6 border-t border-zinc-100 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-400">
              <h4 className="font-bold text-zinc-900 dark:text-white uppercase tracking-wider text-[11px] mb-1.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-500" />
                Shipping Destination
              </h4>
              <p>{order.customer.firstName} {order.customer.lastName}</p>
              <p>{order.customer.address}</p>
              <p>{order.customer.city}, {order.customer.state} {order.customer.postalCode}</p>
              <p>{order.customer.country}</p>
            </div>
          </div>

          {/* Purchased Items (5 cols) */}
          <div className="md:col-span-5 bg-white dark:bg-zinc-900 p-6 sm:p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-6">
            <h3 className="font-serif text-lg font-bold text-zinc-950 dark:text-white pb-3 border-b border-zinc-100 dark:border-zinc-800">
              Purchased Garments
            </h3>

            <div className="space-y-3">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <div className="relative w-14 h-16 rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-zinc-900 dark:text-white truncate">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-zinc-500">
                      {item.colorName} • Size {item.size} • Qty {item.quantity}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-zinc-900 dark:text-white">
                    {formatPrice(item.price * item.quantity, currency)}
                  </span>
                </div>
              ))}
            </div>

            {/* Calculations */}
            <div className="space-y-2 text-xs text-zinc-500 border-t border-zinc-100 dark:border-zinc-800 pt-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-zinc-900 dark:text-white">
                  {formatPrice(order.subtotal, currency)}
                </span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-medium">
                  <span>Discount</span>
                  <span>-{formatPrice(order.discount, currency)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-semibold text-zinc-900 dark:text-white">
                  {order.shipping === 0 ? "Complimentary" : formatPrice(order.shipping, currency)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Taxes & Duties</span>
                <span className="font-semibold text-zinc-900 dark:text-white">
                  {formatPrice(order.tax, currency)}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-zinc-950 dark:text-white pt-2 border-t border-zinc-200 dark:border-zinc-800">
                <span>Total Paid</span>
                <span>{formatPrice(order.total, currency)}</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/shop"
                className="w-full bg-zinc-950 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-950 font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all uppercase text-xs tracking-wider"
              >
                <span>Continue Shopping</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
