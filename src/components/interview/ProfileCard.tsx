import { CalendarDays, Clock, MapPin, UserRound, Video } from "lucide-react";
import type { Interview } from "@/data/types";

export function ProfileCard({ interview }: { interview: Interview }) {
  const online = !!interview.place?.value.includes("ออนไลน์");
  return (
    <div className="relative overflow-hidden rounded-3xl bg-brand p-6 text-white shadow-[var(--shadow-lift)] sm:p-8">
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden />
      <div className="pointer-events-none absolute -top-20 -right-16 h-56 w-56 rounded-full bg-accent-500/20 blur-3xl" aria-hidden />
      <div className="relative">
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-accent-500 px-3 py-1 text-xs font-semibold tracking-wider text-plum-950">
            {interview.id}
          </span>
          <span className="text-sm text-plum-200">Interview Profile</span>
        </div>
        <div className="mt-6 flex items-start gap-4">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/15">
            <UserRound className="h-7 w-7 text-accent-400" aria-hidden />
          </span>
          <div>
            <h1 className="text-xl font-semibold leading-snug sm:text-2xl">{interview.interviewee}</h1>
            <p className="mt-1 text-sm leading-relaxed text-plum-200">{interview.position}</p>
          </div>
        </div>
        <dl className={`mt-7 grid gap-3 text-sm ${interview.place ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
          <div className="flex items-center gap-2.5 rounded-xl bg-white/5 px-3.5 py-3 ring-1 ring-white/10">
            <CalendarDays className="h-4 w-4 text-accent-400" aria-hidden />
            <div>
              <dt className="text-[11px] text-plum-300">วันที่</dt>
              <dd>{interview.dateTh}</dd>
            </div>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl bg-white/5 px-3.5 py-3 ring-1 ring-white/10">
            <Clock className="h-4 w-4 text-accent-400" aria-hidden />
            <div>
              <dt className="text-[11px] text-plum-300">เวลา</dt>
              <dd>{interview.time}</dd>
            </div>
          </div>
          {interview.place && (
          <div className="flex items-center gap-2.5 rounded-xl bg-white/5 px-3.5 py-3 ring-1 ring-white/10">
              {online ? <Video className="h-4 w-4 text-accent-400" aria-hidden /> : <MapPin className="h-4 w-4 text-accent-400" aria-hidden />}
              <div>
                <dt className="text-[11px] text-plum-300">{online ? "ช่องทาง" : "สถานที่"}</dt>
                <dd>{interview.place.value}</dd>
              </div>
            </div>
          )}
        </dl>
        <div className="mt-6 flex flex-wrap gap-2">
          {interview.focusTags.map((t) => (
            <span key={t} className="rounded-full bg-white/10 px-3 py-1 text-xs text-plum-100 ring-1 ring-white/10">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
