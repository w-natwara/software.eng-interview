import {
  Users,
  Workflow,
  Database,
  TriangleAlert,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import type { IconKey } from "@/data/types";

export const phaseIcons: Record<IconKey, LucideIcon> = {
  users: Users,
  workflow: Workflow,
  database: Database,
  alert: TriangleAlert,
  shield: ShieldCheck,
};

/** Accent colors per phase (bg, text, ring). */
export const phaseAccent: Record<IconKey, string> = {
  users: "bg-sky-soft text-navy-700 ring-navy-100",
  workflow: "bg-navy-50 text-navy-700 ring-navy-100",
  database: "bg-[#eef6ff] text-[#1f5fa8] ring-[#d6e8fb]",
  alert: "bg-[#fff5e6] text-[#b45309] ring-[#fde3b8]",
  shield: "bg-[#fbf6e6] text-gold-600 ring-gold-300/60",
};
