import type { LucideIcon } from "lucide-react";

type Props = {
  label: string;
  value: number | string;
  icon: LucideIcon;
  accent?: string;
};

export default function StatCard({ label, value, icon: Icon, accent = "bg-navy text-lime" }: Props) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-line bg-surface p-5">
      <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${accent}`}>
        <Icon size={22} />
      </span>
      <div>
        <p className="text-sm text-muted">{label}</p>
        <p className="font-heading text-3xl font-extrabold text-heading">{value}</p>
      </div>
    </div>
  );
}
