"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { useToast } from "@/context/ToastContext";
import { formatPrice, calculateShipping, calculateTax } from "@/lib/utils";
import confetti from "canvas-confetti";
import {
  ShieldCheck,
  CreditCard,
  Truck,
  Lock,
  ArrowRight,
  Sparkles,
  Check,
  Zap,
  RotateCcw,
} from "lucide-react";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartSubtotal, currency, appliedPromo, addOrder } = useStore();
  const { showToast } = useToast();

  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">("standard");
  const [paymentMethod, setPaymentMethod] = useState<"stripe_card" | "klarna" | "apple_pay" | "cod">("stripe_card");
  const [isProcessing, setIsProcessing] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    country: "United States",
  });

  // Credit Card Form State (Mock Stripe Elements)
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");

  const discountAmount = appliedPromo
    ? appliedPromo.type === "percentage"
      ? (cartSubtotal * appliedPromo.value) / 100
      : appliedPromo.value
    : 0;

  const shippingCost = calculateShipping(cartSubtotal, shippingMethod);
  const taxableAmount = Math.max(0, cartSubtotal - discountAmount);
  const taxAmount = calculateTax(taxableAmount);
  const totalAmount = taxableAmount + shippingCost + taxAmount;

  // Autofill button for demo showcasing
  const handleAutofillDemo = () => {
    setFormData({
      firstName: "Victoria",
      lastName: "Sterling",
      email: "v.sterling@atelier-luxury.com",
      phone: "+1 (212) 555-0199",
      address: "740 Park Avenue, Apt 14B",
      city: "New York",
      state: "NY",
      postalCode: "10021",
      country: "United States",
    });
    setCardNumber("4242 •••• •••• 4242");
    setCardExpiry("12/28");
    setCardCvc("888");
    showToast("Demo customer & Stripe test credentials filled!", "info", "DEMO AUTOFILL");
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.firstName || !formData.email || !formData.address) {
      showToast("Please fill in delivery details to complete checkout.", "error");
      return;
    }

    setIsProcessing(true);

    // Simulate payment gateway roundtrip
    setTimeout(() => {
      // Trigger festive celebration confetti
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {
        // ignore
      }

      const createdOrder = addOrder({
        customer: formData,
        items: cart,
        subtotal: cartSubtotal,
        discount: discountAmount,
        shipping: shippingCost,
        tax: taxAmount,
        total: totalAmount,
        currency,
        paymentMethod,
        paymentStatus: "paid",
        shippingMethod,
      });

      setIsProcessing(false);
      showToast("Order confirmed! Your bespoke garments are being prepared.", "success", "PAYMENT SUCCESSFUL");
      router.push(`/order-success/${createdOrder.id}`);
    }, 1500);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 text-center bg-white dark:bg-zinc-950">
        <h2 className="font-serif text-2xl font-bold mb-2">No Items to Checkout</h2>
        <p className="text-xs text-zinc-500 mb-6">
          Your shopping bag is empty. Please add garments before checking out.
        </p>
        <Link
          href="/shop"
          className="bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 font-bold text-xs uppercase px-6 py-3 rounded-full"
        >
          Browse Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-24">
      {/* Checkout Minimal Header */}
      <header className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="inline-flex flex-col">
            <span className="font-serif text-2xl tracking-[0.25em] font-bold text-zinc-950 dark:text-white uppercase">
              AURA
            </span>
            <span className="text-[8px] tracking-[0.4em] text-zinc-500 uppercase -mt-0.5">
              ATELIER CHECKOUT
            </span>
          </Link>

          {/* Autofill Demo button */}
          <button
            type="button"
            onClick={handleAutofillDemo}
            className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-bold px-3.5 py-2 rounded-xl transition-all shadow-sm"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Autofill Demo Client</span>
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Customer & Payment Form (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Customer Info */}
            <div className="bg-white dark:bg-zinc-900 p-6 sm:p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800">
                <h3 className="font-serif text-lg font-bold text-zinc-950 dark:text-white">
                  1. Client Delivery Information
                </h3>
                <span className="text-xs text-zinc-400">Step 1 of 3</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                    First Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    placeholder="Victoria"
                    className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-3 text-zinc-900 dark:text-white focus:outline-none focus:border-zinc-950 dark:focus:border-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    placeholder="Sterling"
                    className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-3 text-zinc-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                    Email Address (for order tracking) *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="victoria.sterling@gmail.com"
                    className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-3 text-zinc-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                    Delivery Street Address *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="740 Park Avenue, Apt 14B"
                    className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-3 text-zinc-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="New York"
                    className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-3 text-zinc-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                      State / Prov *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      placeholder="NY"
                      className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-3 text-zinc-900 dark:text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                      Postal Code *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.postalCode}
                      onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                      placeholder="10021"
                      className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-3 text-zinc-900 dark:text-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Shipping Method */}
            <div className="bg-white dark:bg-zinc-900 p-6 sm:p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800">
                <h3 className="font-serif text-lg font-bold text-zinc-950 dark:text-white">
                  2. Shipping Preference
                </h3>
                <span className="text-xs text-zinc-400">Step 2 of 3</span>
              </div>

              <div className="space-y-3">
                <label
                  onClick={() => setShippingMethod("standard")}
                  className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                    shippingMethod === "standard"
                      ? "border-zinc-950 dark:border-white bg-zinc-50 dark:bg-zinc-800 shadow-xs"
                      : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-400"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${shippingMethod === "standard" ? "border-zinc-950 dark:border-white bg-zinc-950 dark:bg-white" : "border-zinc-400"}`}>
                      {shippingMethod === "standard" && <div className="w-1.5 h-1.5 rounded-full bg-white dark:bg-zinc-950" />}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-zinc-900 dark:text-white">
                        Standard Carbon-Neutral Courier (3-5 Days)
                      </p>
                      <p className="text-[11px] text-zinc-500">
                        Signature required on delivery. Real-time GPS tracking.
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-zinc-900 dark:text-white">
                    {shippingCost === 0 ? "Complimentary" : formatPrice(12, currency)}
                  </span>
                </label>

                <label
                  onClick={() => setShippingMethod("express")}
                  className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                    shippingMethod === "express"
                      ? "border-zinc-950 dark:border-white bg-zinc-50 dark:bg-zinc-800 shadow-xs"
                      : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-400"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${shippingMethod === "express" ? "border-zinc-950 dark:border-white bg-zinc-950 dark:bg-white" : "border-zinc-400"}`}>
                      {shippingMethod === "express" && <div className="w-1.5 h-1.5 rounded-full bg-white dark:bg-zinc-950" />}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-zinc-900 dark:text-white">
                        Priority Runway Express Air (1-2 Days)
                      </p>
                      <p className="text-[11px] text-zinc-500">
                        Hand-packed with cedar garment bags and priority customs clearance.
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-zinc-900 dark:text-white">
                    {formatPrice(25, currency)}
                  </span>
                </label>
              </div>
            </div>

            {/* Step 3: Payment Method */}
            <div className="bg-white dark:bg-zinc-900 p-6 sm:p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800">
                <h3 className="font-serif text-lg font-bold text-zinc-950 dark:text-white">
                  3. Encrypted Payment
                </h3>
                <span className="text-xs text-zinc-400">Step 3 of 3</span>
              </div>

              {/* Payment Tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("stripe_card")}
                  className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition-all ${
                    paymentMethod === "stripe_card"
                      ? "border-zinc-950 dark:border-white bg-zinc-50 dark:bg-zinc-800 text-zinc-950 dark:text-white"
                      : "border-zinc-200 dark:border-zinc-800 text-zinc-500"
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Stripe Card</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("klarna")}
                  className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition-all ${
                    paymentMethod === "klarna"
                      ? "border-pink-500 bg-pink-500/10 text-pink-600 dark:text-pink-400"
                      : "border-zinc-200 dark:border-zinc-800 text-zinc-500"
                  }`}
                >
                  <span className="font-black">Klarna</span>
                  <span className="text-[10px]">4 Pay</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("apple_pay")}
                  className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition-all ${
                    paymentMethod === "apple_pay"
                      ? "border-zinc-950 dark:border-white bg-zinc-50 dark:bg-zinc-800 text-zinc-950 dark:text-white"
                      : "border-zinc-200 dark:border-zinc-800 text-zinc-500"
                  }`}
                >
                  <span>Apple Pay</span>
                  <span className="text-[10px]">1-Touch</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("cod")}
                  className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition-all ${
                    paymentMethod === "cod"
                      ? "border-zinc-950 dark:border-white bg-zinc-50 dark:bg-zinc-800 text-zinc-950 dark:text-white"
                      : "border-zinc-200 dark:border-zinc-800 text-zinc-500"
                  }`}
                >
                  <Truck className="w-4 h-4" />
                  <span>Pay on Delivery</span>
                </button>
              </div>

              {/* Stripe Card Fields Simulation */}
              {paymentMethod === "stripe_card" && (
                <div className="pt-3 space-y-3 text-xs animate-in fade-in">
                  <div>
                    <label className="block font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                      Card Number (Sandbox Test Mode)
                    </label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="4242 •••• •••• 4242"
                      className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-3 font-mono text-zinc-900 dark:text-white focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM/YY"
                        className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-3 font-mono text-zinc-900 dark:text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                        Security CVC
                      </label>
                      <input
                        type="text"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        placeholder="CVC"
                        className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-3 font-mono text-zinc-900 dark:text-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Order Breakdown (5 cols) */}
          <div className="lg:col-span-5 bg-white dark:bg-zinc-900 p-6 sm:p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
            <h3 className="font-serif text-xl font-bold text-zinc-950 dark:text-white pb-3 border-b border-zinc-100 dark:border-zinc-800">
              Bag Summary ({cart.length} unique pieces)
            </h3>

            {/* Items Mini List */}
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {cart.map((item) => (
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
            <div className="space-y-2.5 text-xs text-zinc-500 border-t border-b border-zinc-100 dark:border-zinc-800 py-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-zinc-900 dark:text-white">
                  {formatPrice(cartSubtotal, currency)}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-medium">
                  <span>Discount ({appliedPromo?.code})</span>
                  <span>-{formatPrice(discountAmount, currency)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping ({shippingMethod === "standard" ? "Standard" : "Express"})</span>
                <span className="font-semibold text-zinc-900 dark:text-white">
                  {shippingCost === 0 ? "Complimentary" : formatPrice(shippingCost, currency)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Taxes & Duties (8%)</span>
                <span className="font-semibold text-zinc-900 dark:text-white">
                  {formatPrice(taxAmount, currency)}
                </span>
              </div>
              <div className="flex justify-between text-lg font-bold text-zinc-950 dark:text-white pt-3 border-t border-zinc-200 dark:border-zinc-800">
                <span>Total Amount</span>
                <span>{formatPrice(totalAmount, currency)}</span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isProcessing}
              className="w-full bg-zinc-950 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-950 font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg uppercase text-xs tracking-widest disabled:opacity-50"
            >
              {isProcessing ? (
                <span>Authorizing Payment...</span>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Place Order • {formatPrice(totalAmount, currency)}</span>
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-2 text-[10px] text-zinc-400 uppercase tracking-wider text-center">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span>Sandbox Test Mode: No real funds charged</span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
