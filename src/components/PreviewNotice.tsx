import { Info } from "lucide-react";

interface PreviewNoticeProps {
  title: string;
  description: string;
  tone?: "sage" | "amber";
}

export function PreviewNotice({
  title,
  description,
  tone = "sage",
}: PreviewNoticeProps) {
  const styles =
    tone === "amber"
      ? "border-amber-300/80 bg-amber-50/90 text-amber-950"
      : "border-sage-border bg-sage-light/70 text-forest";

  return (
    <div
      role="status"
      className={`flex items-start gap-3 rounded-2xl border px-4 py-3.5 text-sm ${styles}`}
    >
      <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      <div>
        <p className="font-semibold">{title}</p>
        <p className="mt-0.5 leading-relaxed opacity-90">{description}</p>
      </div>
    </div>
  );
}
