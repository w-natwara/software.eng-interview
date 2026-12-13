import Link from "next/link";
import { FileText } from "lucide-react";
import { project } from "@/data/project";

export function SiteFooter() {
  return (
    <footer className="no-print mt-24 bg-navy-950 text-navy-200">
      <div className="container-page grid gap-10 py-12 md:grid-cols-3">
        <div>
          <p className="text-base font-semibold text-white">{project.nameTh}</p>
          <p className="text-sm text-navy-300">{project.nameEn}</p>
          <p className="mt-3 text-sm">
            {project.department} · {project.departmentEn}
          </p>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-white">หน้าในเว็บไซต์</p>
          <ul className="mt-3 grid grid-cols-2 gap-2">
            <li><Link className="hover:text-gold-400" href="/">ภาพรวม</Link></li>
            <li><Link className="hover:text-gold-400" href="/comparison">เปรียบเทียบ</Link></li>
            <li><Link className="hover:text-gold-400" href="/interviews/int-001">INT-001</Link></li>
            <li><Link className="hover:text-gold-400" href="/requirements">ความต้องการระบบ</Link></li>
            <li><Link className="hover:text-gold-400" href="/interviews/int-002">INT-002</Link></li>
            <li><Link className="hover:text-gold-400" href="/gallery">ภาพประกอบ</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="flex items-center gap-2 font-semibold text-white">
            <FileText className="h-4 w-4 text-gold-400" aria-hidden /> แหล่งข้อมูล
          </p>
          <p className="mt-3">
            เนื้อหาทั้งหมดอ้างอิงจากเอกสาร <span className="text-white">{project.source}</span>{" "}
            ข้อมูลที่ไม่มีในเอกสารระบุว่า “รอยืนยันข้อมูลเพิ่มเติม”
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-page py-5 text-xs text-navy-400">
          จัดทำเพื่อการนำเสนอผลการสัมภาษณ์เก็บรวบรวมความต้องการ · {project.department}
        </p>
      </div>
    </footer>
  );
}
