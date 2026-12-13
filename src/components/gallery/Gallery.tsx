"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, X, ZoomIn } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { Photo } from "@/data/types";

type GalleryPhoto = Photo & { tag?: string; href?: string };

interface GalleryProps {
  photos: GalleryPhoto[];
  /** "grid" = responsive gallery; "single" = one large figure. */
  variant?: "grid" | "single";
  priority?: boolean;
  sizes?: string;
}

export function Gallery({ photos, variant = "grid", priority = false, sizes }: GalleryProps) {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + photos.length) % photos.length)),
    [photos.length]
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [index, close, step]);

  const current = index !== null ? photos[index] : null;

  return (
    <>
      <div className={variant === "grid" ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3" : ""}>
        {photos.map((p, i) => (
          <figure key={p.src} className="group avoid-break">
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="relative block w-full overflow-hidden rounded-2xl bg-plum-50 ring-1 ring-plum-100 transition hover:ring-plum-300"
              style={{ aspectRatio: `${p.width} / ${p.height}` }}
              aria-label={`ขยายภาพ: ${p.alt}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                priority={priority && i === 0}
                sizes={sizes ?? (variant === "grid" ? "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" : "(min-width:1024px) 50vw, 100vw")}
                className="object-contain transition duration-500 group-hover:scale-[1.03]"
              />
              <span className="no-print absolute inset-0 flex items-end justify-end bg-gradient-to-t from-plum-950/40 via-transparent to-transparent p-3 opacity-0 transition group-hover:opacity-100">
                <span className="flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-plum-800">
                  <ZoomIn className="h-3.5 w-3.5" /> คลิกเพื่อขยาย
                </span>
              </span>
              {p.tag && (
                <span className="absolute top-3 left-3 rounded-full bg-plum-900/85 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                  {p.tag}
                </span>
              )}
            </button>
            <figcaption className="mt-3 flex items-start justify-between gap-3 text-sm leading-relaxed text-plum-600">
              <span>{p.caption}</span>
              {p.href && (
                <Link href={p.href} className="no-print inline-flex shrink-0 items-center gap-1 text-plum-700 hover:text-accent-600">
                  ดูรายละเอียด <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              )}
            </figcaption>
          </figure>
        ))}
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            className="no-print fixed inset-0 z-[90] flex flex-col bg-plum-950/95 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={current.alt}
            onClick={close}
          >
            <div className="flex items-center justify-between px-4 py-3 text-white sm:px-6">
              <span className="text-sm text-plum-200">
                {index! + 1} / {photos.length}
              </span>
              <button
                type="button"
                onClick={close}
                className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20"
                aria-label="ปิดภาพ"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-16">
              <motion.div
                key={current.src}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="relative h-full w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
              </motion.div>
              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      step(-1);
                    }}
                    className="absolute left-2 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-4"
                    aria-label="ภาพก่อนหน้า"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      step(1);
                    }}
                    className="absolute right-2 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-4"
                    aria-label="ภาพถัดไป"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>
            <p className="px-6 py-4 text-center text-sm text-plum-100" onClick={(e) => e.stopPropagation()}>
              {current.caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
