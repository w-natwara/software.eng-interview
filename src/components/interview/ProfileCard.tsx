import { CalendarDays, Clock, MapPin, UserRound, Video } from "lucide-react";
import type { Interview } from "@/data/types";
import { StatusBadge } from "@/components/ui/StatusBadge";

export function ProfileCard({ interview }: { interview: Interview }) {
  const online = interview.place.value.includes("ออนไลน์");
  return (
    <div className="relative overflow-hidden rounded-3xl bg-navy-900 p-6 text-white shadow-[var(--shadow-lift)] sm:p-8">
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden />
      <div className="pointer-events-none absolute -top-20 -right-16 h-56 w-56 rounded-full bg-gold-500/20 blur-3xl" aria-hidden />
      <div className="relative">
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-gold-500 px-3 py-1 text-xs font-semibold tracking-wider text-navy-950">
            {interview.id}
          </span>
          <span className="text-sm text-navy-200">Interview Profile</span>
        </div>
        <div className="mt-6 flex items-start gap-4">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/15">
            <UserRound className="h-7 w-7 text-gold-400" aria-hidden />
          </span>
          <div>
            <h1 className="text-xl font-semibold leading-snug sm:text-2xl">{interview.interviewee}</h1>
            <p className="mt-1 text-sm leading-relaxed text-navy-200">{interview.position}</p>
          </div>
        </div>
        <dl className="mt-7 grid gap-3 text-sm sm:grid-cols-3">
          <div className="flex items-center gap-2.5 rounded-xl bg-white/5 px-3.5 py-3 ring-1 ring-white/10">
            <CalendarDays className="h-4 w-4 text-gold-400" aria-hidden />
            <div>
              <dt className="text-[11px] text-navy-300">วันที่</dt>
              <dd>{interview.dateTh}</dd>
            </div>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl bg-white/5 px-3.5 py-3 ring-1 ring-white/10">
            <Clock className="h-4 w-4 text-gold-400" aria-hidden />
            <div>
              <dt className="text-[11px] text-navy-300">เวลา</dt>
              <dd>{interview.time}</dd>
            </div>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl bg-white/5 px-3.5 py-3 ring-1 ring-white/10">
            {online ? <Video className="h-4 w-4 text-gold-400" aria-hidden /> : <MapPin className="h-4 w-4 text-gold-400" aria-hidden />}
            <div>
              <dt className="text-[11px] text-navy-300">{online ? "ช่องทาง" : "สถานที่"}</dt>
              <dd className={interview.place.pending ? "text-gold-300" : ""}>{interview.place.value}</dd>
            </div>
          </div>
        </dl>
        <div className="mt-6 flex flex-wrap gap-2">
          {interview.focusTags.map((t) => (
            <span key={t} className="rounded-full bg-white/10 px-3 py-1 text-xs text-navy-100 ring-1 ring-white/10">
              {t}
            </span>
          ))}
        </div>
        {interview.place.pending && (
          <div className="mt-5">
            <StatusBadge status="pending" label={`สถานที่: รอยืนยันข้อมูลเพิ่มเติม`} />
          </div>
        )}
      </div>
    </div>
  );
}
