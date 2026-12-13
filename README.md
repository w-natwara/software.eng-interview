# Requirements Interview — ระบบบันทึกการสังเกตการสอน

เว็บไซต์นำเสนอผลการสัมภาษณ์เก็บรวบรวมความต้องการ (Requirements Interview) ของ **ระบบบันทึกการสังเกตการสอน (Teaching Observation Management System)** ภาควิชาคอมพิวเตอร์ศึกษา

> เนื้อหาทั้งหมดอ้างอิงจากเอกสาร **Requirements Interview.pdf** เท่านั้น
> ข้อสมมติและการสังเคราะห์ของทีมแสดงแยกจากข้อเท็จจริงด้วยป้ายสัญลักษณ์

## หน้าในเว็บไซต์

| Route | เนื้อหา |
| --- | --- |
| `/` | ภาพรวมโครงการ, Dashboard ตัวเลข, วัตถุประสงค์, โครงสร้างการบันทึก, การ์ด INT-001 / INT-002, ประเด็นปัญหาหลัก |
| `/interviews/int-001` | สัมภาษณ์เจ้าหน้าที่ผู้รับผิดชอบ — Metadata, Structured Notes 5 ระยะ, Post-Interview Synthesis |
| `/interviews/int-002` | สัมภาษณ์หัวหน้าภาควิชา — แยก As-Is / Future Process ชัดเจน |
| `/comparison` | ตารางเปรียบเทียบ 7 หัวข้อ, ประเด็นที่ตรงกัน, ประเด็นที่ต้องยืนยันข้ามการสัมภาษณ์ |
| `/requirements` | รวม Candidate FR / NFR / ข้อสมมติ / คำถามค้างคา พร้อมตัวกรองตามแหล่งที่มา |
| `/gallery` | ภาพประกอบพร้อม Lightbox (ลูกศรซ้าย-ขวา, Esc) |

ธีม: โทนม่วงไล่เข้ม (โทเคนสี `plum-*`, `accent-*`, `lavender` และ utility `bg-brand`, `bg-brand-soft`, `text-gradient` ใน `src/app/globals.css`)

ฟีเจอร์: Navigation bar + เมนูมือถือ, Sidebar สารบัญแบบ scroll-spy, Timeline, Animation เมื่อเลื่อนหน้า (รองรับ reduced-motion), ปุ่ม Back to Top, Smooth scrolling, Loading animation, ปุ่ม Print / Export PDF (มี print stylesheet สำหรับ A4), Responsive ทุกขนาดหน้าจอ

## เทคโนโลยี

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide React · ฟอนต์ Prompt (`@fontsource/prompt`, ไม่ต้องดึงฟอนต์ตอน build)

## โครงสร้างโปรเจกต์

```
public/images/            ภาพต้นฉบับ (ย่อขนาดแล้ว รักษาสัดส่วนเดิม)
src/
  app/                    หน้าเว็บ (App Router)
    interviews/[slug]/    หน้า INT-001 / INT-002 (static generation)
    comparison/ requirements/ gallery/
  components/
    layout/               Header, Footer, PageLoader, BackToTop
    interview/            ProfileCard, MetadataGrid, PhaseCard, Timeline, Synthesis, TableOfContents, RequirementsExplorer
    gallery/              Gallery + Lightbox
    ui/                   Reveal, SectionHeading, StatusBadge/Legend, PrintButton, icons
  data/                   ★ เนื้อหาทั้งหมด (แก้ไขที่นี่)
    project.ts            ข้อมูลโครงการ / ภาพหลัก
    int001.ts             INT-001
    int002.ts             INT-002
    comparison.ts         ตารางเปรียบเทียบ, ประเด็นร่วม, รายการภาพ
    types.ts              Type ของข้อมูล
```

### การแก้ไขเนื้อหา

แก้ไขไฟล์ใน `src/data/` ได้โดยไม่ต้องแตะ component
- รายการที่ทีมสังเคราะห์เองให้ใส่ `status: "synthesis"`
- ข้อสมมติอยู่ใน `synthesis.assumptions` จะแสดงแยกเป็นป้าย “ข้อสมมติ” เสมอ

## การรันในเครื่อง

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # ตรวจสอบ build สำหรับ production
npm run lint     # ตรวจ type (tsc --noEmit)
```

ต้องใช้ Node.js 20 ขึ้นไป

## Deploy ขึ้น Vercel

โปรเจกต์ไม่ใช้ API key หรือไฟล์ `.env` ใด ๆ (`.env*` ถูกใส่ใน `.gitignore` แล้ว)

1. เข้า <https://vercel.com/new> แล้วล็อกอินด้วยบัญชี GitHub
2. เลือก **Import** repository `software.eng-interview`
3. Framework Preset: **Next.js** (ตรวจพบอัตโนมัติ / กำหนดไว้ใน `vercel.json`)
   - Build Command: `npm run build` · Install Command: `npm install` · Output: ค่าเริ่มต้น
   - Root Directory: `./` · ไม่ต้องตั้ง Environment Variables
4. กด **Deploy** แล้วรอจนได้ URL `https://<project>.vercel.app`
5. ตั้ง **Production Branch** (Settings → Git) เป็น branch ที่ต้องการใช้งานจริง (เช่น `main`) — branch อื่นจะได้ Preview URL

หรือใช้ CLI: `npx vercel` (preview) และ `npx vercel --prod` (production)

## หมายเหตุเรื่องภาพประกอบ

- ใช้เฉพาะภาพต้นฉบับ 3 ภาพ: ป้ายภาควิชา (ภาพหลัก), บรรยากาศการสัมภาษณ์ INT-001, บรรยากาศการสัมภาษณ์ออนไลน์ INT-002
- ภาพหน้าจอ “ตัวอย่างการกรอกข้อมูลจริง (Sample Filled Log)” เป็นตัวอย่างของโครงการอื่น (ระบบยืม-คืนอุปกรณ์โสตฯ) จึง **ไม่ได้นำมาใช้** เป็นหลักฐานของโครงการนี้
