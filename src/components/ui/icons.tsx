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
  users: "bg-lavender text-plum-700 ring-plum-100",
  workflow: "bg-plum-50 text-plum-700 ring-plum-100",
  database: "bg-[#eef0ff] text-[#4338ca] ring-[#dcdcfb]",
  alert: "bg-[#fff5e6] text-[#b45309] ring-[#fde3b8]",
  shield: "bg-[#fdf2ff] text-accent-600 ring-accent-300/60",
};
