"use client";

import Link from "next/link";

export default function PrintBar() {
  return (
    <div className="mx-auto mb-4 flex max-w-[800px] items-center justify-between gap-3 print:hidden">
      <Link href="/" className="text-sm font-medium text-slate-600 hover:text-slate-900">
        ← Portfolio
      </Link>
      <button
        type="button"
        onClick={() => window.print()}
        className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
      >
        Save as PDF
      </button>
    </div>
  );
}
