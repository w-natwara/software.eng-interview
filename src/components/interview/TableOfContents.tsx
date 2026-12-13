"use client";

import { useEffect, useState } from "react";
import { List } from "lucide-react";

export interface TocItem {
  id: string;
  label: string;
  level?: 1 | 2;
}

/** Sticky sidebar TOC with scroll-spy (desktop) / horizontal chips (mobile). */
export function TableOfContents({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const onScroll = () => {
      let current = items[0]?.id;
      for (const i of items) {
        const el = document.getElementById(i.id);
        if (el && el.getBoundingClientRect().top <= 140) current = i.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  return (
    <>
      {/* mobile / tablet */}
      <nav aria-label="สารบัญ" className="no-print -mx-5 overflow-x-auto px-5 lg:hidden">
        <ul className="flex gap-2 pb-2">
          {items
            .filter((i) => i.level !== 2)
            .map((i) => (
              <li key={i.id}>
                <a
                  href={`#${i.id}`}
                  className={`block whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm ring-1 ${
                    active === i.id ? "bg-navy-800 text-white ring-navy-800" : "bg-white text-navy-600 ring-navy-100"
                  }`}
                >
                  {i.label}
                </a>
              </li>
            ))}
        </ul>
      </nav>

      {/* desktop */}
      <nav aria-label="สารบัญ" className="no-print sticky top-24 hidden lg:block">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-navy-500 uppercase">
          <List className="h-3.5 w-3.5" aria-hidden /> สารบัญ
        </p>
        <ul className="mt-4 space-y-0.5 border-l border-navy-100">
          {items.map((i) => (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                className={`-ml-px block border-l-2 py-1.5 text-sm transition ${i.level === 2 ? "pl-7" : "pl-4"} ${
                  active === i.id
                    ? "border-gold-500 font-medium text-navy-900"
                    : "border-transparent text-navy-500 hover:border-navy-300 hover:text-navy-800"
                }`}
              >
                {i.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
