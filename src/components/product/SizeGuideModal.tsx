"use client";

import React, { useState } from "react";
import { X, Ruler, CheckCircle2 } from "lucide-react";

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  category?: string;
}

export default function SizeGuideModal({ isOpen, onClose, category = "apparel" }: SizeGuideModalProps) {
  const [unit, setUnit] = useState<"cm" | "inches">("inches");

  if (!isOpen) return null;

  const measurements = [
    { size: "XS", us: "34", eu: "44", chestIn: "34 - 36", chestCm: "86 - 91", waistIn: "28 - 30", waistCm: "71 - 76", hipsIn: "34 - 36", hipsCm: "86 - 91" },
    { size: "S", us: "36", eu: "46", chestIn: "36 - 38", chestCm: "91 - 96", waistIn: "30 - 32", waistCm: "76 - 81", hipsIn: "36 - 38", hipsCm: "91 - 96" },
    { size: "M", us: "38 - 40", eu: "48 - 50", chestIn: "38 - 40", chestCm: "96 - 101", waistIn: "32 - 34", waistCm: "81 - 86", hipsIn: "38 - 40", hipsCm: "96 - 101" },
    { size: "L", us: "42", eu: "52", chestIn: "41 - 43", chestCm: "104 - 109", waistIn: "35 - 37", waistCm: "89 - 94", hipsIn: "41 - 43", hipsCm: "104 - 109" },
    { size: "XL", us: "44", eu: "54", chestIn: "44 - 46", chestCm: "112 - 117", waistIn: "38 - 40", waistCm: "96 - 101", hipsIn: "44 - 46", hipsCm: "112 - 117" },
    { size: "XXL", us: "46", eu: "56", chestIn: "47 - 49", chestCm: "119 - 124", waistIn: "41 - 43", waistCm: "104 - 109", hipsIn: "47 - 49", hipsCm: "119 - 124" },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div
        className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden p-6 sm:p-8 animate-in zoom-in-95 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <Ruler className="w-5 h-5 text-amber-500" />
            <h2 className="font-serif text-xl font-bold text-zinc-900 dark:text-white">
              Atelier Size & Measurement Guide
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Unit Toggle */}
        <div className="flex items-center justify-between my-5">
          <p className="text-xs text-zinc-500">
            All body measurements are approximate standards.
          </p>
          <div className="flex items-center bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl border border-zinc-200 dark:border-zinc-700">
            <button
              onClick={() => setUnit("inches")}
              className={`text-xs font-semibold px-3 py-1 rounded-lg transition-all ${
                unit === "inches"
                  ? "bg-white dark:bg-zinc-900 text-zinc-950 dark:text-white shadow-xs"
                  : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
              }`}
            >
              Inches (in)
            </button>
            <button
              onClick={() => setUnit("cm")}
              className={`text-xs font-semibold px-3 py-1 rounded-lg transition-all ${
                unit === "cm"
                  ? "bg-white dark:bg-zinc-900 text-zinc-950 dark:text-white shadow-xs"
                  : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
              }`}
            >
              Centimeters (cm)
            </button>
          </div>
        </div>

        {/* Measurement Table */}
        <div className="overflow-x-auto border border-zinc-200 dark:border-zinc-800 rounded-2xl">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-50 dark:bg-zinc-800/80 text-zinc-500 font-semibold uppercase tracking-wider border-b border-zinc-200 dark:border-zinc-800">
              <tr>
                <th className="py-3 px-4">Size</th>
                <th className="py-3 px-4">US / UK</th>
                <th className="py-3 px-4">EU / IT</th>
                <th className="py-3 px-4">Chest</th>
                <th className="py-3 px-4">Waist</th>
                <th className="py-3 px-4">Hips</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 text-zinc-700 dark:text-zinc-300">
              {measurements.map((row) => (
                <tr key={row.size} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors">
                  <td className="py-3 px-4 font-bold text-zinc-900 dark:text-white">{row.size}</td>
                  <td className="py-3 px-4 font-mono">{row.us}</td>
                  <td className="py-3 px-4 font-mono">{row.eu}</td>
                  <td className="py-3 px-4">{unit === "inches" ? `${row.chestIn}"` : `${row.chestCm} cm`}</td>
                  <td className="py-3 px-4">{unit === "inches" ? `${row.waistIn}"` : `${row.waistCm} cm`}</td>
                  <td className="py-3 px-4">{unit === "inches" ? `${row.hipsIn}"` : `${row.hipsCm} cm`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* How to Measure */}
        <div className="mt-6 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-800">
          <h4 className="text-xs uppercase font-bold tracking-wider text-zinc-900 dark:text-white mb-2 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            How to Measure For an Exact Fit
          </h4>
          <ul className="text-xs text-zinc-500 space-y-1.5 leading-relaxed">
            <li><strong>Chest:</strong> Measure around the fullest part of your chest, keeping the tape horizontal under the arms.</li>
            <li><strong>Waist:</strong> Measure around your natural waistline, typically the narrowest point above your hips.</li>
            <li><strong>Hips:</strong> Stand with feet together and measure around the fullest point of your hips and seat.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
