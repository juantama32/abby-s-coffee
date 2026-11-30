import { cn } from "@/lib/utils";

export function Chips<V extends string | number>({
  options,
  value,
  onChange,
  label,
}: {
  options: ReadonlyArray<readonly [V, string]>;
  value: V;
  onChange: (v: V) => void;
  label: string;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
      {options.map(([v, text]) => (
        <button
          key={String(v)}
          type="button"
          role="radio"
          aria-checked={v === value}
          onClick={() => onChange(v)}
          className={cn(
            "min-h-11 cursor-pointer rounded-full border px-3.5 py-2 text-[13px] font-semibold transition",
            v === value ? "border-leaf-d bg-leaf-d text-white" : "border-ink/20 bg-white hover:border-leaf-d",
          )}
        >
          {text}
        </button>
      ))}
    </div>
  );
}
