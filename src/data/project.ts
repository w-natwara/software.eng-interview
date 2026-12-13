import type { Photo } from "./types";

export const project = {
  nameTh: "ระบบบันทึกการสังเกตการสอน",
  nameEn: "Teaching Observation Management System",
  department: "ภาควิชาคอมพิวเตอร์ศึกษา",
  departmentEn: "Department of Computer Education",
  source: "Requirements Interview.pdf",
  interviewDate: "9 ธันวาคม 2569",
  description:
    "เว็บไซต์นำเสนอผลการสัมภาษณ์เก็บรวบรวมความต้องการ (Requirements Interview) ของระบบบันทึกการสังเกตการสอน ภาควิชาคอมพิวเตอร์ศึกษา จากผู้เกี่ยวข้อง 2 ท่าน ครอบคลุมการจัดทำหนังสือส่งตัวนักศึกษา การรวบรวมรายงานการสังเกตการสอน การยืนยันรายงานโดยครูพี่เลี้ยง และแนวทางการสังเกตการสอนรูปแบบใหม่ 3 ครั้ง",
  objectives: [
    {
      title: "ศึกษากระบวนการปัจจุบัน (As-Is)",
      text: "ทำความเข้าใจขั้นตอนการทำงานจริงของเจ้าหน้าที่และภาควิชา ตั้งแต่ก่อนออกสังเกตการสอนจนถึงการส่งรายงาน",
    },
    {
      title: "ระบุปัญหาและอุปสรรค",
      text: "รวบรวมจุดติดขัดและกรณีพิเศษที่ผู้ให้ข้อมูลระบุ เช่น งานซ้ำซ้อน เอกสารกระดาษ และการติดตามสถานะ",
    },
    {
      title: "แยกข้อเท็จจริงออกจากข้อสมมติ",
      text: "บันทึกข้อมูลดิบที่ผู้ใช้เล่าแยกจากการตีความของทีม เพื่อลดอคติก่อนออกแบบฐานข้อมูลหรือเขียนโค้ด",
    },
    {
      title: "สกัดข้อกำหนดเบื้องต้น",
      text: "สังเคราะห์ Candidate Requirements (FR/NFR) และคำถามค้างคาเพื่อนำไปยืนยันกับผู้เกี่ยวข้องในรอบถัดไป",
    },
  ],
  method: [
    { th: "ข้อมูลทั่วไป", en: "Interview Metadata" },
    { th: "บันทึกตามโครงสร้าง 5 ระยะ", en: "Structured Notes" },
    { th: "วิเคราะห์หลังสัมภาษณ์", en: "Post-Interview Synthesis" },
  ],
};

export const heroPhoto: Photo = {
  src: "/images/department-sign.jpg",
  alt: "ภาพถ่ายบริเวณป้ายภาควิชาคอมพิวเตอร์ศึกษา (Department of Computer Education)",
  caption: "บริเวณป้ายภาควิชาคอมพิวเตอร์ศึกษา (Department of Computer Education) — ภาพหลักของโครงการ",
  width: 1800,
  height: 1351,
};

/** Legend used across the site to separate facts from assumptions. */
export const legend = [
  {
    key: "fact",
    label: "ข้อเท็จจริง (As-Is Facts)",
    text: "สรุปจากคำตอบของผู้ให้ข้อมูลตามเอกสาร",
  },
  {
    key: "synthesis",
    label: "การสังเคราะห์ของทีม",
    text: "ทีมผู้สัมภาษณ์สรุปหรือสกัดจากปัญหาที่ผู้ให้ข้อมูลระบุ",
  },
  {
    key: "assumption",
    label: "ข้อสมมติ (ต้องยืนยัน)",
    text: "การตีความของทีม ยังไม่ใช่ข้อเท็จจริง",
  },
  {
    key: "pending",
    label: "รอยืนยันข้อมูลเพิ่มเติม",
    text: "เอกสารระบุว่ายังไม่มีข้อมูลหรือต้องสอบถามเพิ่ม",
  },
] as const;
