"use client";

import { Hero } from "@/components/ui/animated-hero";
import { CinematicFooter } from "@/components/ui/motion-footer";
import { KineticScrollGallery } from "@/components/ui/kinetic-scroll-gallery";
import { motion } from "framer-motion";
import { Orbitron } from "next/font/google";

const orbitron = Orbitron({ subsets: ["latin"], weight: "400" });

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const MORE_IMAGES = [
  `${BASE}/more-thumbnails/FOCUS.png`,
  `${BASE}/more-thumbnails/candelstick.png`,
  `${BASE}/more-thumbnails/earn-money-on-2026-2.png`,
  `${BASE}/more-thumbnails/lead-tier-list.png`,
  `${BASE}/more-thumbnails/newone4.png`,
  `${BASE}/more-thumbnails/otra%20version.png`,
  `${BASE}/more-thumbnails/this%20prints2.png`,
  `${BASE}/more-thumbnails/thumbnail%20gym%20before%20after.png`,
  `${BASE}/more-thumbnails/todo%20versus%20mejorado.png`,
];

const THUMBNAIL_IMAGES = [
  `${BASE}/thumbnails/2025.png`,
  `${BASE}/thumbnails/250kminiatura%202.png`,
  `${BASE}/thumbnails/5-consejos.png`,
  `${BASE}/thumbnails/700k-per-month-brand-thumbnail.png`,
  `${BASE}/thumbnails/another%20arrow.png`,
  `${BASE}/thumbnails/averstimulated%20brain.png`,
  `${BASE}/thumbnails/burger-bash-2026.png`,
  `${BASE}/thumbnails/day-in-life-2.png`,
  `${BASE}/thumbnails/design1.png`,
  `${BASE}/thumbnails/detox-dollar-dorado.png`,
  `${BASE}/thumbnails/dropshipping-on-x.png`,
  `${BASE}/thumbnails/dropshipping-thumb.png`,
  `${BASE}/thumbnails/earn-money-with-ai.png`,
  `${BASE}/thumbnails/experiencia-banana-rancia.png`,
  `${BASE}/thumbnails/Henry-Purchase.png`,
  `${BASE}/thumbnails/jeffery-epstein.png`,
  `${BASE}/thumbnails/matias-bottero-miniatura-1.png`,
  `${BASE}/thumbnails/matias-bottero-miniatura.png`,
  `${BASE}/thumbnails/Pakow%20costa%20rica.png`,
  `${BASE}/thumbnails/retire-in-5-years.png`,
  `${BASE}/thumbnails/rubiks-cube.png`,
  `${BASE}/thumbnails/scrabble%201.png`,
  `${BASE}/thumbnails/setp-by-step.png`,
  `${BASE}/thumbnails/this%20keeps%20you%20broke.png`,
  `${BASE}/thumbnails/thumbnail%20revamp%20masato%20creator.png`,
  `${BASE}/thumbnails/thumbnail-leads.png`,
  `${BASE}/thumbnails/1m-month-youtube.png`,
];

const ALL_THUMBNAILS = [...THUMBNAIL_IMAGES, ...MORE_IMAGES];



export default function Home() {
  return (
    <main className="bg-[#030303]">
      {/* HERO */}
      <section id="inicio" className="relative h-screen overflow-hidden">
        <Hero images={ALL_THUMBNAILS} />
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="relative bg-[#030303] pt-24 pb-6">
        <div className="text-center px-4 mb-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
  
            <h2
              className={`${orbitron.className} display-heading whitespace-nowrap leading-none text-[clamp(1.75rem,7.2vw,7.5rem)]`}
            >
              Portfolio
            </h2>
          </motion.div>
        </div>

        <div className="flex justify-center mb-8">
          <div className="h-px w-32 bg-gradient-to-r from-transparent via-[#a3e635]/50 to-transparent" />
        </div>

        <div className="flex flex-col items-center px-4 max-w-5xl mx-auto">
          <KineticScrollGallery images={ALL_THUMBNAILS} />
        </div>
      </section>

      {/* FOOTER */}
      <div id="contacto">
        <CinematicFooter />
      </div>
    </main>
  );
}
