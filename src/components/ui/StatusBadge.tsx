import { CircleCheck, Lightbulb, Sparkles } from "lucide-react";

export type Status = "fact" | "assumption" | "synthesis";

const styles: Record<Status, { cls: string; label: string; Icon: typeof CircleCheck }> = {
  fact: { cls: "bg-emerald-50 text-emerald-700 ring-emerald-200", label: "ข้อเท็จจริง", Icon: CircleCheck },
  synthesis: { cls: "bg-lavender text-plum-700 ring-plum-200", label: "การสังเคราะห์ของทีม", Icon: Sparkles },
  assumption: { cls: "bg-teal-50 text-teal-700 ring-teal-200", label: "ข้อสมมติ", Icon: Lightbulb },
};

export function StatusBadge({ status, label }: { status: Status; label?: string }) {
  const s = styles[status];
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ${s.cls}`}
    >
      <s.Icon className="h-3 w-3" aria-hidden />
      {label ?? s.label}
    </span>
  );
}

export function Legend({ compact = false, stacked = false }: { compact?: boolean; stacked?: boolean }) {
  const items: { status: Status; text: string }[] = [
    { status: "fact", text: "สรุปจากคำตอบของผู้ให้ข้อมูลตามเอกสาร" },
    { status: "synthesis", text: "ทีมสรุปหรือสกัดจากปัญหาที่ผู้ให้ข้อมูลระบุ" },
    { status: "assumption", text: "การตีความของทีม ต้องนำไปยืนยัน" },
  ];
  return (
    <div className={`card avoid-break ${compact ? "p-4" : "p-5"}`}>
      <p className="text-sm font-semibold text-plum-800">คำอธิบายสัญลักษณ์ — แยกข้อเท็จจริงออกจากข้อสมมติ</p>
      <ul className={`mt-3 grid gap-2.5 ${stacked ? "" : "sm:grid-cols-3"}`}>
        {items.map((i) => (
          <li key={i.status} className="flex items-start gap-2 text-sm text-plum-600">
            <StatusBadge status={i.status} />
            <span className="leading-snug">{i.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
