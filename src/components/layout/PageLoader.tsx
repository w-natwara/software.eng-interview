"use client";

import { AnimatePresence, motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { useEffect, useState } from "react";

/** Brief branded splash on first load. */
export function PageLoader() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 700);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="no-print fixed inset-0 z-[100] grid place-items-center bg-brand"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          aria-hidden
        >
          <div className="flex flex-col items-center gap-5">
            <motion.div
              className="grid h-16 w-16 place-items-center rounded-2xl bg-plum-800 text-accent-400 ring-1 ring-white/10"
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            >
              <GraduationCap className="h-8 w-8" />
            </motion.div>
            <div className="h-1 w-40 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full w-1/2 rounded-full bg-accent-500"
                initial={{ x: "-100%" }}
                animate={{ x: "200%" }}
                transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
            <p className="text-sm text-plum-300">Requirements Interview</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
