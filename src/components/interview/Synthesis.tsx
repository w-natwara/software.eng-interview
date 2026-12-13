"use client";

import { motion } from "framer-motion";
import { CircleHelp, Lightbulb, ListChecks, Quote, ShieldCheck } from "lucide-react";
import { useState } from "react";
import type { Interview } from "@/data/types";
import { StatusBadge } from "@/components/ui/StatusBadge";

type TabKey = "statements" | "assumptions" | "questions" | "fr" | "nfr";

export function Synthesis({ interview }: { interview: Interview }) {
  const s = interview.synthesis;
  const tabs: { key: TabKey; label: string; count: number; Icon: typeof Quote }[] = [
    { key: "statements", label: "สาระสำคัญ", count: s.statements.length, Icon: Quote },
    { key: "assumptions", label: "ข้อสมมติ", count: s.assumptions.length, Icon: Lightbulb },
    { key: "questions", label: "คำถามค้างคา", count: s.questions.length, Icon: CircleHelp },
    { key: "fr", label: "Functional", count: s.fr.length, Icon: ListChecks },
    { key: "nfr", label: "Non-Functional", count: s.nfr.length, Icon: ShieldCheck },
  ];
  const [active, setActive] = useState<TabKey>("statements");

  const panel = (key: TabKey) => {
    switch (key) {
      case "statements":
        return (
          <div>
            <p className="mb-4 text-sm text-plum-500">
              ไม่มีบทถอดเสียงแบบคำต่อคำ จึงเป็นการสรุปความ (Paraphrased Statements) ไม่ใช่คำพูดโดยตรง
            </p>
            <ul className="grid gap-3 md:grid-cols-2">
              {s.statements.map((t) => (
                <li key={t} className="avoid-break flex gap-3 rounded-xl bg-lavender/60 p-4 ring-1 ring-plum-100">
                  <Quote className="h-5 w-5 shrink-0 text-accent-500" aria-hidden />
                  <span className="text-[15px] leading-relaxed text-plum-800">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      case "assumptions":
        return (
          <div>
            <p className="mb-4 flex flex-wrap items-center gap-2 text-sm text-plum-500">
              <StatusBadge status="assumption" /> ประเด็นเพื่อการตรวจสอบ ไม่ใช่ข้อเท็จจริงหรือข้อกำหนดที่ได้รับการยืนยันแล้ว
            </p>
            <ul className="grid gap-3 md:grid-cols-2">
              {s.assumptions.map((a) => (
                <li key={a.code} className="avoid-break rounded-xl border border-dashed border-teal-200 bg-teal-50/40 p-4">
                  <span className="rounded-md bg-teal-100 px-2 py-0.5 text-xs font-semibold text-teal-700">{a.code}</span>
                  <p className="mt-2 text-[15px] leading-relaxed text-plum-800">{a.text}</p>
                  {a.label && <p className="mt-2 text-sm text-teal-700">วิธียืนยัน: {a.label}</p>}
                </li>
              ))}
            </ul>
          </div>
        );
      case "questions":
        return (
          <ul className="grid gap-3 md:grid-cols-2">
            {s.questions.map((q) => (
              <li key={q.code} className="avoid-break flex gap-3 rounded-xl bg-amber-50/50 p-4 ring-1 ring-amber-100">
                <span className="h-fit rounded-md bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">{q.code}</span>
                <span className="text-[15px] leading-relaxed text-plum-800">{q.text}</span>
              </li>
            ))}
          </ul>
        );
      case "fr":
      case "nfr": {
        const list = key === "fr" ? s.fr : s.nfr;
        return (
          <div>
            <p className="mb-4 text-sm text-plum-500">
              ข้อกำหนดเบื้องต้นที่สกัดจากการสัมภาษณ์ (Candidate Requirements) — ต้องนำไปตรวจสอบและยืนยันกับผู้เกี่ยวข้องอีกครั้ง
            </p>
            <div className="overflow-hidden rounded-xl ring-1 ring-plum-100">
              <table className="w-full text-left text-[15px]">
                <thead className="bg-plum-800 text-sm text-white">
                  <tr>
                    <th className="w-28 px-4 py-3 font-medium">รหัส</th>
                    <th className="px-4 py-3 font-medium">ข้อกำหนด</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-plum-100">
                  {list.map((r, i) => (
                    <tr key={r.code} className={`avoid-break ${i % 2 ? "bg-plum-50/40" : "bg-white"}`}>
                      <td className="px-4 py-3 align-top font-semibold text-plum-700">{r.code}</td>
                      <td className="px-4 py-3 leading-relaxed text-plum-800">
                        {r.label && <span className="mr-2 font-medium text-accent-600">({r.label})</span>}
                        {r.text}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      }
    }
  };

  return (
    <div className="card p-5 sm:p-6">
      <div role="tablist" aria-label="หัวข้อการวิเคราะห์" className="no-print -mx-1 flex gap-1 overflow-x-auto pb-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            role="tab"
            type="button"
            aria-selected={active === t.key}
            aria-controls={`panel-${interview.slug}-${t.key}`}
            onClick={() => setActive(t.key)}
            className={`relative flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm transition ${
              active === t.key ? "text-white" : "text-plum-600 hover:bg-plum-50"
            }`}
          >
            {active === t.key && (
              <motion.span layoutId={`syn-tab-${interview.slug}`} className="absolute inset-0 -z-0 rounded-full bg-plum-800" />
            )}
            <t.Icon className="relative h-4 w-4" aria-hidden />
            <span className="relative">{t.label}</span>
            <span
              className={`relative rounded-full px-1.5 text-xs ${active === t.key ? "bg-accent-500 text-plum-950" : "bg-plum-100 text-plum-600"}`}
            >
              {t.count}
            </span>
          </button>
        ))}
      </div>
      {tabs.map((t) => (
        <section
          key={t.key}
          id={`panel-${interview.slug}-${t.key}`}
          role="tabpanel"
          className={`mt-5 ${active === t.key ? "block" : "hidden print:block"}`}
        >
          <h4 className="mb-3 hidden text-base font-semibold text-plum-900 print:block">
            {t.label} ({t.count})
          </h4>
          {panel(t.key)}
        </section>
      ))}
    </div>
  );
}
