import type { Metadata } from "next";
import { Images } from "lucide-react";
import { galleryPhotos } from "@/data/comparison";
import { Gallery } from "@/components/gallery/Gallery";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = { title: "ภาพประกอบ" };

export default function GalleryPage() {
  return (
    <section className="container-page py-14">
      <SectionHeading
        eyebrow="Gallery"
        title={
          <span className="flex items-center gap-3">
            <Images className="h-8 w-8 text-accent-500" aria-hidden /> ภาพประกอบโครงการ
          </span>
        }
        description="ภาพต้นฉบับจากการลงพื้นที่และการสัมภาษณ์ คลิกที่ภาพเพื่อขยาย (ใช้ปุ่มลูกศรเพื่อเลื่อนภาพ และ Esc เพื่อปิด)"
      />
      <div className="mt-10">
        <Gallery photos={galleryPhotos} />
      </div>
    </section>
  );
}
