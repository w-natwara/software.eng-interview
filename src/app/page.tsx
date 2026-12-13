import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  CircleHelp,
  ClipboardList,
  Clock,
  FileText,
  GitCompareArrows,
  Lightbulb,
  ListChecks,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  TriangleAlert,
  Users,
  Video,
} from "lucide-react";
import { heroPhoto, project } from "@/data/project";
import { interviews } from "@/data/comparison";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Legend } from "@/components/ui/StatusBadge";
import { Gallery } from "@/components/gallery/Gallery";
import { phaseIcons } from "@/components/ui/icons";
import { int001 } from "@/data/int001";

const objectiveIcons = [Search, TriangleAlert, Lightbulb, ListChecks];

export default function HomePage() {
  const total = (k: "fr" | "nfr" | "assumptions" | "questions") =>
    interviews.reduce((n, i) => n + i.synthesis[k].length, 0);

  const stats = [
    { value: interviews.length, label: "ผู้ให้สัมภาษณ์", sub: "เจ้าหน้าที่ · หัวหน้าภาควิชา", Icon: Users },
    { value: 5, label: "ระยะการบันทึก", sub: "Structured Notes", Icon: ClipboardList },
    { value: total("fr"), label: "Functional Req.", sub: "Candidate FR (12 + 12)", Icon: ListChecks },
    { value: total("nfr"), label: "Non-Functional Req.", sub: "Candidate NFR (6 + 7)", Icon: ShieldCheck },
    { value: total("assumptions"), label: "ข้อสมมติที่ต้องยืนยัน", sub: "Assumptions (8 + 7)", Icon: Lightbulb },
    { value: total("questions"), label: "คำถามค้างคา", sub: "Open Questions (11 + 12)", Icon: CircleHelp },
  ];

  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden bg-brand text-white">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden />
        <div className="pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full bg-plum-600/40 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-accent-500/15 blur-3xl" aria-hidden />
        <div className="container-page relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:py-24">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs text-plum-100 ring-1 ring-white/15">
              <Building2 className="h-3.5 w-3.5 text-accent-400" aria-hidden />
              {project.department} · {project.departmentEn}
            </p>
            <h1 className="mt-6 text-3xl leading-tight font-semibold sm:text-4xl lg:text-5xl">
              ระบบบันทึก<span className="whitespace-nowrap">การสังเกตการสอน</span>
              <span className="text-gradient mt-2 block text-xl font-normal sm:text-2xl">{project.nameEn}</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-plum-200 sm:text-lg">{project.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#interviews" className="btn-accent">
                ดูผลการสัมภาษณ์ <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/comparison" className="btn border border-white/20 text-white hover:bg-white/10">
                <GitCompareArrows className="h-4 w-4" /> เปรียบเทียบ INT-001 / INT-002
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-plum-300">
              <span className="inline-flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-accent-400" aria-hidden /> สัมภาษณ์ {project.interviewDate}
              </span>
              <span className="inline-flex items-center gap-2">
                <FileText className="h-4 w-4 text-accent-400" aria-hidden /> อ้างอิง {project.source}
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="relative">
            <div className="absolute -inset-3 rounded-[28px] bg-gradient-to-br from-accent-500/40 via-white/5 to-plum-500/30 blur-sm" aria-hidden />
            <div className="relative rounded-3xl bg-white p-2.5 shadow-2xl [&_figcaption]:px-2 [&_figcaption]:pb-1 [&_figcaption]:text-plum-600">
              <Gallery photos={[heroPhoto]} variant="single" priority sizes="(min-width:1024px) 45vw, 100vw" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- DASHBOARD ---------------- */}
      <section className="container-page -mt-8 relative z-10">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.05} className="card card-hover p-4 sm:p-5">
              <s.Icon className="h-5 w-5 text-accent-500" aria-hidden />
              <p className="mt-3 text-3xl font-semibold text-plum-900">{s.value}</p>
              <p className="text-sm font-medium text-plum-800">{s.label}</p>
              <p className="mt-0.5 text-xs text-plum-500">{s.sub}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-3 text-xs text-plum-500">
          ตัวเลขนับจากรายการใน Post-Interview Synthesis ของเอกสาร — ข้อกำหนดทั้งหมดเป็นข้อกำหนดเบื้องต้นที่ต้องนำไปยืนยัน
        </p>
      </section>

      {/* ---------------- OBJECTIVES ---------------- */}
      <section className="container-page mt-24" id="objectives">
        <SectionHeading
          eyebrow="Interview Objectives"
          title="วัตถุประสงค์ของการสัมภาษณ์"
          description="การสัมภาษณ์ใช้แบบฟอร์มบันทึกที่แยก “ข้อมูลดิบที่ผู้ใช้เล่า” ออกจาก “การตีความเชิงระบบของนักศึกษา” เพื่อลดอคติและป้องกันการทึกทักเอาเองก่อนเริ่มออกแบบระบบ"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {project.objectives.map((o, i) => {
            const Icon = objectiveIcons[i];
            return (
              <Reveal key={o.title} delay={i * 0.06} className="card card-hover group p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-plum-800 text-accent-400 transition group-hover:bg-accent-500 group-hover:text-plum-950">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-5 font-semibold text-plum-900">{o.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-plum-600">{o.text}</p>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ---------------- METHOD ---------------- */}
      <section className="mt-24 bg-lavender/60 py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Methodology"
            title="โครงสร้างการบันทึกข้อมูลการสัมภาษณ์"
            description="ผลการสัมภาษณ์แต่ละครั้งนำเสนอเป็น 3 ส่วนตามแบบฟอร์ม Requirements Interview Log Template"
          />
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {project.method.map((m, i) => (
              <Reveal as="li" key={m.en} delay={i * 0.08} className="card relative p-6">
                <span className="text-5xl font-semibold text-plum-100">0{i + 1}</span>
                <h3 className="mt-2 font-semibold text-plum-900">{m.th}</h3>
                <p className="text-sm text-accent-600">{m.en}</p>
                {i === 1 && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {int001.phases.map((p) => {
                      const Icon = phaseIcons[p.icon];
                      return (
                        <li
                          key={p.no}
                          className="inline-flex items-center gap-1.5 rounded-full bg-plum-50 px-2.5 py-1 text-xs text-plum-700"
                          title={p.titleTh}
                        >
                          <Icon className="h-3.5 w-3.5" aria-hidden /> {p.titleEn}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------------- INTERVIEW CARDS ---------------- */}
      <section className="container-page mt-24 scroll-mt-24" id="interviews">
        <SectionHeading
          eyebrow="Interviewees"
          title="ผู้ให้สัมภาษณ์ 2 ท่าน"
          description="เลือกการสัมภาษณ์เพื่อดูข้อมูลทั่วไป บันทึกตามโครงสร้าง 5 ระยะ และการวิเคราะห์หลังสัมภาษณ์"
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {interviews.map((iv, i) => {
            const online = !!iv.place?.value.includes("ออนไลน์");
            return (
              <Reveal key={iv.id} delay={i * 0.1}>
                <Link
                  href={`/interviews/${iv.slug}`}
                  className="card card-hover group flex h-full flex-col overflow-hidden"
                >
                  <div className="relative aspect-[16/8] overflow-hidden bg-plum-100">
                    <Image
                      src={iv.photo.src}
                      alt={iv.photo.alt}
                      fill
                      sizes="(min-width:1024px) 50vw, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-plum-950/85 via-plum-950/20 to-transparent" />
                    <span className="absolute top-4 left-4 rounded-full bg-accent-500 px-3 py-1 text-xs font-semibold text-plum-950">
                      {iv.id}
                    </span>
                    <p className="absolute bottom-4 left-5 right-5 text-lg font-semibold text-white">{iv.shortTitle}</p>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-semibold text-plum-900">{iv.interviewee}</p>
                    <p className="mt-1 text-sm leading-relaxed text-plum-600">{iv.position}</p>
                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-plum-600">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="h-4 w-4 text-accent-500" aria-hidden /> {iv.dateTh}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-4 w-4 text-accent-500" aria-hidden /> {iv.time}
                      </span>
                      {iv.place && (
                        <span className="inline-flex items-center gap-1.5">
                          {online ? (
                            <Video className="h-4 w-4 text-accent-500" aria-hidden />
                          ) : (
                            <MapPin className="h-4 w-4 text-accent-500" aria-hidden />
                          )}
                          {iv.place.value}
                        </span>
                      )}
                    </div>
                    <div className="mt-5 rounded-xl bg-lavender/70 p-4 text-sm text-plum-700">
                      <p className="flex items-center gap-1.5 text-xs font-semibold text-plum-500">
                        <Target className="h-3.5 w-3.5" aria-hidden /> ประเด็นหลักที่ได้รับข้อมูล
                      </p>
                      <p className="mt-1.5 leading-relaxed">{iv.focus}</p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-2 self-start rounded-full bg-plum-800 px-5 py-2.5 text-sm font-medium text-white transition group-hover:bg-accent-500 group-hover:text-plum-950">
                      ดูรายละเอียด {iv.id} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ---------------- KEY FINDINGS ---------------- */}
      <section className="container-page mt-24">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Key Findings"
              title="ประเด็นปัญหาหลักจากการสัมภาษณ์"
              description="สรุปจากหมวด Pain Points ของทั้งสองการสัมภาษณ์ รายละเอียดเต็มอยู่ในหน้าของแต่ละ INT"
            />
            <div className="mt-6">
              <Legend compact stacked />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {interviews.map((iv) => {
              const pains = iv.phases.find((p) => p.icon === "alert")!.groups[0].items;
              return (
                <Reveal key={iv.id} className="card p-5">
                  <p className="flex items-center gap-2 text-sm font-semibold text-plum-900">
                    <span className="rounded-md bg-plum-800 px-2 py-0.5 text-xs text-white">{iv.id}</span>
                    {iv.shortTitle}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {pains.map((p) => (
                      <li key={p.text} className="flex gap-2 text-sm leading-relaxed text-plum-700">
                        <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#d97706]" aria-hidden />
                        <span className="line-clamp-3">{p.text}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="container-page mt-24">
        <Reveal className="relative overflow-hidden rounded-3xl bg-brand p-8 text-white sm:p-12">
          <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden />
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="eyebrow !text-accent-400">
                <Sparkles className="h-3.5 w-3.5" /> Next Step
              </p>
              <h2 className="mt-2 text-2xl font-semibold">ดูภาพรวมความต้องการของระบบจากทั้งสองการสัมภาษณ์</h2>
              <p className="mt-2 text-plum-200">รวม Candidate Requirements, ข้อสมมติ และคำถามที่ต้องยืนยันในรอบถัดไป</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/requirements" className="btn-accent">
                ความต้องการระบบ <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/comparison" className="btn border border-white/20 text-white hover:bg-white/10">
                เปรียบเทียบผล
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
