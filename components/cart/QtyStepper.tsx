"use client";

import { cn } from "@/lib/utils";

/** Stepper qty. Ketikan kosong/0 diabaikan; hapus baris lewat `onMinusAtMin`. */
export function QtyStepper({
  value,
  onChange,
  label,
  onMinusAtMin,
  className,
}: {
  value: number;
  onChange: (n: number) => void;
  label: string;
  onMinusAtMin?: () => void;
  className?: string;
}) {
  return (
    <div className={cn("inline-flex items-center overflow-hidden rounded-full border-[1.5px] border-leaf-d bg-white", className)}>
      <button
        type="button"
        aria-label={`Kurangi ${label}`}
        onClick={() => (value <= 1 ? onMinusAtMin?.() : onChange(value - 1))}
        disabled={value <= 1 && !onMinusAtMin}
        className="size-11 cursor-pointer text-xl text-leaf-d disabled:cursor-not-allowed disabled:opacity-40"
      >
        −
      </button>
      <input
        type="number"
        min={1}
        max={500}
        inputMode="numeric"
        value={value}
        aria-label={`Jumlah ${label}`}
        onChange={(e) => {
          const n = Math.floor(Number(e.target.value));
          if (Number.isFinite(n) && n >= 1) onChange(Math.min(500, n));
        }}
        className="w-12 border-0 bg-transparent text-center text-[15px] font-bold outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
      />
      <button type="button" aria-label={`Tambah ${label}`} onClick={() => onChange(Math.min(500, value + 1))} className="size-11 cursor-pointer text-xl text-leaf-d">
        +
      </button>
    </div>
  );
}
