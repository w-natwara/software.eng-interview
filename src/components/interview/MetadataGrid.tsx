import { CalendarClock, ClipboardList, FolderKanban, Hash, Target, UserRound, Users } from "lucide-react";
import type { Interview } from "@/data/types";
import { project } from "@/data/project";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Reveal } from "@/components/ui/Reveal";

export function MetadataGrid({ interview }: { interview: Interview }) {
  const online = interview.place.value.includes("ออนไลน์");
  const items = [
    {
      no: 1,
      icon: Hash,
      label: "รหัสการสัมภาษณ์",
      body: <p className="text-lg font-semibold text-navy-900">{interview.id}</p>,
    },
    {
      no: 2,
      icon: FolderKanban,
      label: "ชื่อโครงการ / ระบบ",
      body: (
        <p>
          {project.nameTh} ของ{project.department}
          <span className="block text-sm text-navy-500">{project.nameEn}</span>
        </p>
      ),
    },
    {
      no: 3,
      icon: CalendarClock,
      label: online ? "วัน เวลา และช่องทางสัมภาษณ์" : "วัน เวลา และสถานที่",
      body: (
        <div className="space-y-1.5">
          <p>
            {interview.dateTh} ({interview.dateRaw}) · เวลา {interview.time}
          </p>
          <p className="flex flex-wrap items-center gap-2">
            <span>{online ? "ช่องทาง" : "สถานที่"}: {interview.place.value}</span>
            {interview.place.pending && <StatusBadge status="pending" />}
          </p>
          {interview.place.note && <p className="text-xs text-navy-500">หมายเหตุ: {interview.place.note}</p>}
        </div>
      ),
    },
    {
      no: 4,
      icon: UserRound,
      label: "ผู้ให้ข้อมูลและตำแหน่ง",
      body: (
        <p>
          <span className="font-medium text-navy-900">{interview.interviewee}</span>
          <span className="block text-sm text-navy-600">{interview.position}</span>
        </p>
      ),
    },
    {
      no: 5,
      icon: Users,
      label: "ทีมผู้สัมภาษณ์ (นักศึกษา) และบทบาท",
      body: (
        <ul className="space-y-1.5">
          {interview.team.map((m) => (
            <li key={m.role} className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-navy-50 px-2 py-0.5 text-xs font-medium text-navy-700">{m.role}</span>
              <span>{m.name}</span>
            </li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((it, i) => (
        <Reveal key={it.no} delay={i * 0.04} className="card card-hover avoid-break p-5">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-sky-soft text-navy-700">
              <it.icon className="h-4.5 w-4.5" aria-hidden />
            </span>
            <p className="text-xs font-semibold tracking-wide text-navy-500">
              {it.no}. {it.label}
            </p>
          </div>
          <div className="mt-3 text-[15px] leading-relaxed text-navy-800">{it.body}</div>
        </Reveal>
      ))}
      <Reveal delay={0.2} className="card avoid-break border-gold-300/70 bg-gradient-to-br from-[#fffaf0] to-white p-5 md:col-span-2">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gold-500 text-navy-950">
            <Target className="h-4.5 w-4.5" aria-hidden />
          </span>
          <p className="text-xs font-semibold tracking-wide text-navy-500">6. วัตถุประสงค์ของการสัมภาษณ์</p>
        </div>
        <ol className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {interview.objectives.map((o, i) => (
            <li key={o} className="flex gap-3 text-[15px] leading-relaxed text-navy-800">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-navy-800 text-xs font-semibold text-white">
                {i + 1}
              </span>
              {o}
            </li>
          ))}
        </ol>
        <p className="mt-4 flex items-center gap-2 text-xs text-navy-500">
          <ClipboardList className="h-3.5 w-3.5" aria-hidden /> อ้างอิง: Requirements Interview.pdf — ส่วน Interview Metadata
        </p>
      </Reveal>
    </div>
  );
}
