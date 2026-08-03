"use client";

import { useState } from "react";
import { Hero } from "@/components/ui/animated-hero";
import { CinematicFooter } from "@/components/ui/motion-footer";
import { WorkGallery } from "@/components/ui/work-gallery";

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
  const [galleryOpen, setGalleryOpen] = useState(false);

  return (
    <main>
      {/* HERO */}
      <section id="inicio" className="relative h-screen overflow-hidden">
        <Hero images={ALL_THUMBNAILS} onOpenWork={() => setGalleryOpen(true)} />
      </section>

      {/* FOOTER */}
      <div id="contacto">
        <CinematicFooter />
      </div>

      <WorkGallery open={galleryOpen} onClose={() => setGalleryOpen(false)} images={ALL_THUMBNAILS} />
    </main>
  );
}
