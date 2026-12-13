"use client";

import { Printer } from "lucide-react";

export function PrintButton({ className = "", label = "Print / Export PDF" }: { className?: string; label?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={`no-print ${className}`}
      aria-label="พิมพ์หรือบันทึกเป็น PDF"
    >
      <Printer className="h-4 w-4" aria-hidden />
      <span>{label}</span>
    </button>
  );
}
