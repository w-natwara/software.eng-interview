import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CircleHelp, FileText, GitCompareArrows, Link2, UserRound } from "lucide-react";
import { commonThemes, comparisonRows, crossCheck, interviews } from "@/data/comparison";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PrintButton } from "@/components/ui/PrintButton";

export const metadata: Metadata = { title: "เปรียบเทียบผลการสัมภาษณ์" };

export default function ComparisonPage() {
  const [a, b] = interviews;
  return (
    <div>
      <section className="bg-brand-soft">
        <div className="container-page py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Interview Comparison"
              title={
                <span className="flex items-center gap-3">
                  <GitCompareArrows className="h-8 w-8 text-accent-500" aria-hidden /> เปรียบเทียบผลการสัมภาษณ์
                </span>
              }
              description="ทั้งสองการสัมภาษณ์ให้ข้อมูลคนละช่วงของกระบวนการ เมื่อนำมารวมกันจะเห็นภาพตั้งแต่ก่อนออกสังเกตการสอนจนถึงการยืนยันรายงาน"
            />
            <PrintButton className="btn-ghost" />
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {[a, b].map((iv, i) => (
              <Reveal key={iv.id} delay={i * 0.08} className={`card p-6 ${i === 0 ? "border-t-4 border-t-plum-700" : "border-t-4 border-t-accent-500"}`}>
                <div className="flex items-center gap-3">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${i === 0 ? "bg-plum-800 text-white" : "bg-accent-500 text-plum-950"}`}>
                    {iv.id}
                  </span>
                  <span className="flex items-center gap-1.5 text-sm text-plum-600">
                    <UserRound className="h-4 w-4" aria-hidden /> {iv.shortTitle}
                  </span>
                </div>
                <p className="mt-4 text-lg font-semibold leading-snug text-plum-900">{iv.focus}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {iv.focusTags.map((t) => (
                    <span key={t} className="rounded-full bg-plum-50 px-3 py-1 text-xs text-plum-700">{t}</span>
                  ))}
                </div>
                <Link href={`/interviews/${iv.slug}`} className="no-print mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-plum-700 hover:text-accent-600">
                  ดูรายละเอียด {iv.id} <ArrowRight className="h-4 w-4" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page mt-6">
        {/* desktop table */}
        <div className="hidden overflow-hidden rounded-2xl ring-1 ring-plum-100 md:block">
          <table className="w-full table-fixed text-left">
            <thead>
              <tr className="text-sm">
                <th className="w-[20%] bg-plum-950 px-5 py-4 font-medium text-plum-200">หัวข้อเปรียบเทียบ</th>
                <th className="bg-plum-800 px-5 py-4 font-semibold text-white">
                  INT-001 <span className="block text-xs font-normal text-plum-200">{a.interviewee}</span>
                </th>
                <th className="bg-gradient-to-r from-accent-500 to-plum-500 px-5 py-4 font-semibold text-white">
                  INT-002 <span className="block text-xs font-normal text-white/80">{b.interviewee}</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-plum-100">
              {comparisonRows.map((r, i) => (
                <tr key={r.topic} className={`avoid-break align-top ${i % 2 ? "bg-plum-50/40" : "bg-white"} transition hover:bg-lavender/60`}>
                  <th scope="row" className="px-5 py-5 text-sm font-semibold text-plum-900">{r.topic}</th>
                  {[r.int001, r.int002].map((col, ci) => (
                    <td key={ci} className="px-5 py-5">
                      <ul className="space-y-2">
                        {col.map((t) => (
                          <li key={t} className="flex gap-2 text-[15px] leading-relaxed text-plum-800">
                            <span className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${ci === 0 ? "bg-plum-600" : "bg-accent-500"}`} aria-hidden />
                            {t}
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* mobile cards */}
        <div className="space-y-4 md:hidden">
          {comparisonRows.map((r) => (
            <div key={r.topic} className="card overflow-hidden">
              <p className="bg-plum-950 px-4 py-3 text-sm font-semibold text-white">{r.topic}</p>
              {[{ id: "INT-001", col: r.int001 }, { id: "INT-002", col: r.int002 }].map((c, ci) => (
                <div key={c.id} className={`px-4 py-4 ${ci ? "border-t border-plum-100 bg-[#fbf5ff]" : ""}`}>
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${ci ? "bg-accent-500 text-plum-950" : "bg-plum-800 text-white"}`}>{c.id}</span>
                  <ul className="mt-2.5 space-y-1.5">
                    {c.col.map((t) => (
                      <li key={t} className="text-sm leading-relaxed text-plum-800">• {t}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
        <p className="mt-3 flex items-center gap-1.5 text-xs text-plum-500">
          <FileText className="h-3.5 w-3.5" aria-hidden /> สรุปจาก Requirements Interview.pdf — แนวทางการพัฒนาระบบเป็น Candidate Requirements ที่ต้องยืนยัน
        </p>
      </section>

      <section className="container-page mt-20 grid gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Common Themes" title="ประเด็นที่ตรงกัน" />
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {commonThemes.map((t, i) => (
              <Reveal key={t.title} delay={i * 0.05} className="card card-hover p-5">
                <Link2 className="h-5 w-5 text-accent-500" aria-hidden />
                <p className="mt-3 font-semibold text-plum-900">{t.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-plum-600">{t.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <div>
          <SectionHeading eyebrow="Cross-check" title="ประเด็นที่ต้องยืนยันระหว่างสองการสัมภาษณ์" />
          <div className="mt-6 space-y-4">
            {crossCheck.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.05} className="card border-l-4 border-l-amber-400 p-5">
                <p className="flex items-center gap-2 font-semibold text-plum-900">
                  <CircleHelp className="h-5 w-5 text-amber-500" aria-hidden /> {c.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-plum-600">{c.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
