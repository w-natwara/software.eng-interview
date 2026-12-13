"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GraduationCap, Menu, Printer, X } from "lucide-react";

const links = [
  { href: "/", label: "ภาพรวม" },
  { href: "/interviews/int-001", label: "INT-001" },
  { href: "/interviews/int-002", label: "INT-002" },
  { href: "/comparison", label: "เปรียบเทียบ" },
  { href: "/requirements", label: "ความต้องการระบบ" },
  { href: "/gallery", label: "ภาพประกอบ" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`no-print sticky top-0 z-40 transition-all duration-300 ${
        scrolled ? "border-b border-plum-100 bg-white/85 shadow-sm backdrop-blur-md" : "bg-white/60 backdrop-blur"
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between gap-4" aria-label="เมนูหลัก">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-plum-500 to-plum-900 text-accent-300 shadow-md shadow-plum-500/30 transition group-hover:brightness-110">
            <GraduationCap className="h-5 w-5" aria-hidden />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold text-plum-900">Requirements Interview</span>
            <span className="block text-[11px] text-plum-500">ระบบบันทึกการสังเกตการสอน</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`relative rounded-full px-3.5 py-2 text-sm transition ${
                  isActive(l.href) ? "text-plum-900" : "text-plum-500 hover:text-plum-900"
                }`}
              >
                {isActive(l.href) && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-lavender ring-1 ring-plum-100"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-ghost hidden !px-3.5 !py-2 sm:inline-flex"
            aria-label="พิมพ์หรือบันทึกเป็น PDF"
          >
            <Printer className="h-4 w-4" aria-hidden />
            <span className="hidden xl:inline">Export PDF</span>
          </button>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-xl border border-plum-100 text-plum-800 lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "ปิดเมนู" : "เปิดเมนู"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-plum-100 bg-white lg:hidden"
          >
            <ul className="container-page grid gap-1 py-3">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={`block rounded-xl px-4 py-3 text-base ${
                      isActive(l.href) ? "bg-lavender font-medium text-plum-900" : "text-plum-600"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex w-full items-center gap-2 rounded-xl px-4 py-3 text-left text-base text-plum-600"
                >
                  <Printer className="h-4 w-4" /> Print / Export PDF
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
