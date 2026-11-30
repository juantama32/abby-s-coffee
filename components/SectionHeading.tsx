import { eyebrow } from "@/lib/ui";
import { cn } from "@/lib/utils";

export function SectionHeading({
  label,
  title,
  lead,
  dark = false,
}: {
  label: string;
  title: string;
  lead?: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="mb-10">
      <span className={cn(eyebrow, dark ? "text-leaf" : "text-copper")}>{label}</span>
      <h2 className="font-display text-[clamp(28px,4.2vw,42px)] mb-3">{title}</h2>
      {lead && <p className={cn("text-[17px] max-w-[62ch]", dark ? "text-cream/90" : "text-muted")}>{lead}</p>}
    </div>
  );
}
