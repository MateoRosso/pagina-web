"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { X } from "lucide-react";

const gridVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.025, delayChildren: 0.05 } },
};

const tileVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.94 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

// Every 6th thumbnail becomes a larger featured tile so the grid reads as a
// curated mosaic instead of a flat, uniform sheet of equal-sized crops.
const isFeatured = (i: number) => i % 6 === 2;

export function WorkGallery({
  open,
  onClose,
  images,
}: {
  open: boolean;
  onClose: () => void;
  images: readonly string[];
}) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleClose = () => {
    setSelected(null);
    onClose();
  };

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (selected) setSelected(null);
      else onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose, selected]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[1000] overflow-y-auto bg-black"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/5 bg-black px-4 py-4 md:px-8 md:py-6">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a3e635]">
              Trabajos
            </span>
            <button
              onClick={handleClose}
              aria-label="Cerrar"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white transition-colors hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <motion.div
            variants={gridVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-2 auto-rows-[120px] gap-3 px-4 py-6 [grid-auto-flow:dense] sm:grid-cols-3 sm:auto-rows-[140px] md:grid-cols-4 md:auto-rows-[160px] md:gap-4 md:px-8 md:py-8"
          >
            {images.map((src, i) => (
              <motion.div
                key={src}
                variants={tileVariants}
                className={isFeatured(i) ? "relative col-span-2 row-span-2" : "relative"}
              >
                <button
                  onClick={() => setSelected(src)}
                  className="group relative block h-full w-full overflow-hidden rounded-xl bg-white/5 transition-[transform,box-shadow] duration-300 will-change-transform hover:z-10 hover:shadow-[0_18px_36px_-12px_rgba(163,230,53,0.35)] hover:ring-1 hover:ring-[#a3e635]/40 hover:[transform:perspective(700px)_rotateX(4deg)_rotateY(-4deg)_scale(1.04)]"
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover"
                  />
                </button>
              </motion.div>
            ))}
          </motion.div>

          <AnimatePresence>
            {selected && (
              <motion.div
                className="fixed inset-0 z-[1010] flex items-center justify-center bg-black/90 p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelected(null)}
              >
                <motion.div
                  className="relative w-full max-w-4xl max-h-[90vh]"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <Image
                    src={selected}
                    alt="Miniatura"
                    width={1280}
                    height={720}
                    className="h-auto w-full rounded-lg object-contain"
                  />
                  <button
                    onClick={() => setSelected(null)}
                    aria-label="Cerrar imagen"
                    className="absolute -top-3 -right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-black/90 md:top-3 md:right-3"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
