export default function Loading() {
  return (
    <div className="container-page grid min-h-[60vh] place-items-center" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-4">
        <span className="h-10 w-10 animate-spin rounded-full border-4 border-plum-100 border-t-accent-500" />
        <p className="text-sm text-plum-500">กำลังโหลดเนื้อหา…</p>
      </div>
    </div>
  );
}
