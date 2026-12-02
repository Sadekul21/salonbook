const styles: Record<string, string> = {
  pending: "bg-warning/15 text-warning",
  confirmed: "bg-royal/10 text-accent-text",
  cancelled: "bg-error-soft text-error",
  paid: "bg-success/15 text-success",
   failed: "bg-error-soft text-error",
  unpaid: "bg-page-alt text-muted",
  active: "bg-success/15 text-success",
  inactive: "bg-page-alt text-muted",
  blocked: "bg-error-soft text-error",
};

export default function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap capitalize ${
        styles[status] || "bg-page-alt text-muted"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}
