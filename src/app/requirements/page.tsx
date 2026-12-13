import type { Metadata } from "next";
import { ClipboardCheck } from "lucide-react";
import { interviews } from "@/data/comparison";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Legend } from "@/components/ui/StatusBadge";
import { PrintButton } from "@/components/ui/PrintButton";
import { RequirementsExplorer } from "@/components/interview/RequirementsExplorer";

export const metadata: Metadata = { title: "ความต้องการของระบบ" };

export default function RequirementsPage() {
  return (
    <div>
      <section className="bg-gradient-to-b from-sky-soft to-white">
        <div className="container-page py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Candidate Requirements"
              title={
                <span className="flex items-center gap-3">
                  <ClipboardCheck className="h-8 w-8 text-gold-500" aria-hidden /> แนวทางและความต้องการในการพัฒนาระบบ
                </span>
              }
              description="รวมข้อกำหนดเบื้องต้น ข้อสมมติ และคำถามค้างคาจากทั้งสองการสัมภาษณ์ ทุกรายการเป็นผลการสังเคราะห์ของทีมผู้สัมภาษณ์ที่ต้องนำไปตรวจสอบและยืนยันกับผู้เกี่ยวข้องอีกครั้ง"
            />
            <PrintButton className="btn-ghost" />
          </div>
          <div className="mt-8 max-w-4xl">
            <Legend compact />
          </div>
        </div>
      </section>
      <section className="container-page">
        <RequirementsExplorer interviews={interviews} />
      </section>
    </div>
  );
}
