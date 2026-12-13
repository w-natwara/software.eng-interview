import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { getInterview, interviews } from "@/data/comparison";
import { ProfileCard } from "@/components/interview/ProfileCard";
import { MetadataGrid } from "@/components/interview/MetadataGrid";
import { PhaseCard } from "@/components/interview/PhaseCard";
import { Synthesis } from "@/components/interview/Synthesis";
import { TableOfContents, type TocItem } from "@/components/interview/TableOfContents";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Legend } from "@/components/ui/StatusBadge";
import { Gallery } from "@/components/gallery/Gallery";
import { PrintButton } from "@/components/ui/PrintButton";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return interviews.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const iv = getInterview(slug);
  if (!iv) return {};
  return { title: `${iv.id} ${iv.shortTitle}`, description: `${iv.interviewee} — ${iv.position}` };
}

export default async function InterviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const iv = getInterview(slug);
  if (!iv) notFound();

  const other = interviews.find((i) => i.slug !== iv.slug)!;

  const toc: TocItem[] = [
    { id: "metadata", label: "1. ข้อมูลทั่วไป" },
    { id: "notes", label: "2. บันทึก 5 ระยะ" },
    ...iv.phases.map((p) => ({ id: `phase-${p.no}`, label: `${p.no}. ${p.titleEn}`, level: 2 as const })),
    { id: "synthesis", label: "3. วิเคราะห์หลังสัมภาษณ์" },
  ];

  return (
    <div className="pb-8">
      {/* header band */}
      <section className="bg-gradient-to-b from-sky-soft to-white">
        <div className="container-page pt-8 pb-12">
          <nav aria-label="breadcrumb" className="no-print flex items-center gap-1.5 text-sm text-navy-500">
            <Link href="/" className="hover:text-navy-800">ภาพรวม</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <span className="text-navy-800">{iv.id}</span>
          </nav>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">
                <span className="h-px w-6 bg-gold-500" aria-hidden /> Requirements Interview · {iv.id}
              </p>
              <p className="mt-2 text-2xl font-semibold text-navy-900 sm:text-3xl">{iv.shortTitle}</p>
            </div>
            <PrintButton className="btn-ghost" />
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-center">
            <Reveal>
              <ProfileCard interview={iv} />
            </Reveal>
            <Reveal delay={0.1} className="card p-2.5 print:mx-auto print:w-[55%] [&_figcaption]:px-2 [&_figcaption]:pb-1">
              <Gallery photos={[iv.photo]} variant="single" priority />
            </Reveal>
          </div>
        </div>
      </section>

      <div className="container-page grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="min-w-0">
          <TableOfContents items={toc} />
        </aside>

        <div className="min-w-0 space-y-20">
          <section id="metadata" className="scroll-mt-24">
            <SectionHeading
              eyebrow="Part 1 · Interview Metadata"
              title="ข้อมูลทั่วไปของการสัมภาษณ์"
            />
            <div className="mt-8">
              <MetadataGrid interview={iv} />
            </div>
          </section>

          <section id="notes" className="print-break scroll-mt-24">
            <SectionHeading
              eyebrow="Part 2 · Structured Notes"
              title="บันทึกข้อมูลตามโครงสร้าง 5 ระยะ"
              description="สรุปคำตอบและข้อเท็จจริงจากผู้ใช้ (As-Is Facts) พร้อมเอกสาร/หลักฐานอ้างอิงที่ขอดู (Artifacts)"
            />
            <div className="mt-6">
              <Legend compact />
            </div>
            <div className="mt-8 space-y-8">
              {iv.phases.map((p) => (
                <PhaseCard key={p.no} phase={p} anchor={`phase-${p.no}`} />
              ))}
            </div>
          </section>

          <section id="synthesis" className="print-break scroll-mt-24">
            <SectionHeading
              eyebrow="Part 3 · Post-Interview Synthesis"
              title="การวิเคราะห์และสังเคราะห์หลังสัมภาษณ์"
              description="แยกข้อเท็จจริงออกจากข้อสมมติ: สาระสำคัญ ข้อสมมติที่ต้องยืนยัน คำถามค้างคา และข้อกำหนดเบื้องต้น"
            />
            <div className="mt-8">
              <Synthesis interview={iv} />
            </div>
          </section>


          <nav aria-label="การสัมภาษณ์อื่น" className="no-print grid gap-4 sm:grid-cols-2">
            <Link href="/" className="card card-hover flex items-center gap-3 p-5 text-navy-700">
              <ArrowLeft className="h-5 w-5 text-gold-500" />
              <span>
                <span className="block text-xs text-navy-500">กลับไปที่</span>
                ภาพรวมโครงการ
              </span>
            </Link>
            <Link href={`/interviews/${other.slug}`} className="card card-hover flex items-center justify-end gap-3 p-5 text-right text-navy-700">
              <span>
                <span className="block text-xs text-navy-500">ถัดไป · {other.id}</span>
                {other.shortTitle}
              </span>
              <ArrowRight className="h-5 w-5 text-gold-500" />
            </Link>
          </nav>
        </div>
      </div>
    </div>
  );
}
