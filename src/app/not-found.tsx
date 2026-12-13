import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page grid min-h-[60vh] place-items-center text-center">
      <div>
        <p className="text-6xl font-semibold text-navy-200">404</p>
        <h1 className="mt-4 text-xl font-semibold text-navy-900">ไม่พบหน้าที่ต้องการ</h1>
        <Link href="/" className="btn-primary mt-6">กลับหน้าภาพรวม</Link>
      </div>
    </div>
  );
}
