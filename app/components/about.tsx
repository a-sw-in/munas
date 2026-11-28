"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/* ── Design tool square badge ── */
function ToolBadge({ bg, label }: { bg: string; label: string }) {
  return (
    <div
      className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-xs font-black shadow-lg"
      style={{ background: bg }}
    >
      {label}
    </div>
  );
}

export default function About({
  isVisible = false,
  animate = true,
}: {
  isVisible?: boolean;
  animate?: boolean;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panels = [panelRef.current, mobilePanelRef.current];
    panels.forEach((el) => {
      if (!el) return;
      if (isVisible && animate) {
        // Coming from Home — replay wave-up animation
        el.classList.remove("about-animate", "about-static");
        void el.offsetWidth; // force reflow so animation restarts
        el.classList.add("about-animate");
      } else if (isVisible && !animate) {
        // Coming back from Video — show text instantly, no animation
        el.classList.remove("about-animate");
        el.classList.add("about-static");
      } else {
        el.classList.remove("about-animate", "about-static");
      }
    });
  }, [isVisible, animate]);

  return (
    <section
      id="about"
      className="relative w-full min-h-[100svh] overflow-hidden"
      style={{ background: "#050506" }}
    >
      {/* ══════════════════════════════════════════════════════════════════
          1. LAPTOP / PC SCREEN (hidden md:block & hidden md:flex)
          DIRECT CHILDREN OF <section> — 100% EXACT ORIGINAL UNTOUCHED CODE
      ══════════════════════════════════════════════════════════════════ */}

      {/* IMAGE AREA — fluted-bg.jpg oval-faded behind, munas.png on top */}
      <div className="hidden lg:block absolute right-[-60px] top-[10vh] w-[45%] h-full z-0">
        {/* fluted-bg.jpg with oval mask */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('/fluted-bg.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(1.8)",
            maskImage:
              "radial-gradient(ellipse 110% 55% at 23% 45%, black 0%, black 36%, rgba(0,0,0,0.5) 54%, transparent 72%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 115% 55% at 23% 45%, black 0%, black 36%, rgba(0,0,0,0.5) 54%, transparent 72%)",
          }}
        />

        {/* munas.png — greyscale */}
        <Image
          src="/assets/munas.png"
          alt="Munaz M K"
          fill
          sizes="45vw"
          className="object-cover object-center z-10 grayscale"
          priority
        />

        {/* bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-68 z-20 pointer-events-none"
          style={{
            background: "linear-gradient(to top, #050506 0%, transparent 100%)",
          }}
        />

        {/* left-edge fade */}
        <div
          className="absolute inset-y-0 left-0 w-2/6 z-20 pointer-events-none"
          style={{
            background: "linear-gradient(to right, #050506 0%, transparent 100%)",
          }}
        />
      </div>

      {/* LEFT CONTENT PANEL (PC) */}
      <div
        ref={panelRef}
        className="hidden lg:flex relative z-20 flex-col justify-center min-h-[100svh] py-16"
        style={{
          width: "42%",
          paddingLeft: "clamp(4rem, 8vw, 8rem)",
          paddingTop: "clamp(2rem, 7vw, 7rem)",
        }}
      >
        {/* Hello I'am */}
        <p className="wi wi-1 text-white/70 text-2xl font-light mb-1 tracking-wide">
          Hello I&apos;am
        </p>

        {/* Name */}
        <h1
          className="wi wi-2 font-black text-white leading-none  tracking-tight"
          style={{ fontSize: "clamp(3rem, 6vw, 5.5rem)" }}
        >
          Munas M K
        </h1>

        {/* Tentang Saya */}
        <h3
          className="wi wi-3 text-white font-bold text-sm"
          style={{ paddingTop: "clamp(1rem, 2vw, 2rem)" }}
        >
          About Me :
        </h3>
        <p className="wi wi-4 text-white/55 text-[13px] leading-[1.5] mb-3 max-w-[400px]">
          Focused on the intersection of visual storytelling, creative direction, and contemporary aesthetics, guided by a strong sense of visual communication and creative strategy.

Areas of work include branding, cinematography, video editing, visual identity, and creative production, bringing concepts to life through distinctive visual narratives.

Professional pursuits also extend to fashion and modelling, with an emphasis on styling, personal presentation, and fashion-oriented visual projects.
        </p>

        {/* 2-column: Pengalaman | Pendidikan */}
        <div
          className="wi wi-5 grid grid-cols-2 gap-x-6 gap-y-5"
          style={{ paddingTop: "clamp(0.5rem, 0.5vw, 1rem)" }}
        >
          {/* Col 1 — Pengalaman */}
          <div>
            <h3 className="text-white font-bold text-sm mb-2">Experience :</h3>
            <div className="text-white/55 text-[12px] leading-relaxed space-y-2">
              <div>
                <p className="text-white/80 font-semibold">2024 - 2025</p>
                <p>Revyne Studio - Cinematographer
                </p>
              </div>
              <div>
                <p className="text-white/80 font-semibold">2025 - 2026</p>
                <p>Revyne Studio - Graphic Designer</p>
              </div>
            </div>
          </div>

          {/* Col 2 — Pendidikan */}
          <div className="flex flex-col gap-5">
            <div>
              <h3 className="text-white font-bold text-sm mb-2">Freelance :</h3>
              <div className="text-white/55 text-[12px] leading-relaxed">
                <p>Pothys</p>
                <p>Rajakumari silks</p>
                <p>Urban Productions</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          2. MOBILE SCREEN (block md:hidden)
          munas.png in background WITHOUT any fade or filter, just grayscale
          Text on bottom section with upward black gradient fade
      ══════════════════════════════════════════════════════════════════ */}
      <div className="absolute inset-0 block lg:hidden w-full h-full min-h-[100svh]">
        {/* Background munas.png with fluted-bg backdrop */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          {/* fluted-bg.jpg with oval mask */}
          <div
            className="absolute inset-0 z-0"
            style={{
              backgroundImage: "url('/fluted-bg.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              filter: "brightness(1.8)",
              maskImage:
                "radial-gradient(ellipse 110% 55% at 23% 45%, black 0%, black 36%, rgba(0,0,0,0.5) 54%, transparent 72%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 115% 55% at 23% 45%, black 0%, black 36%, rgba(0,0,0,0.5) 54%, transparent 72%)",
            }}
          />

          <Image
            src="/assets/munas.png"
            alt="Munaz M K"
            fill
            sizes="(max-width: 1023px) 100vw, 45vw"
            className="object-cover object-[50%_15%] z-10 grayscale"
            priority
          />
        </div>

        {/* Upward black gradient: Height reduced by 25% (h-[75%]), bottom black fading to top */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[75%] pointer-events-none z-10"
          style={{
            background:
              "linear-gradient(to top, #050506 0%, #050506 35%, rgba(5,5,6,0.85) 60%, rgba(5,5,6,0.35) 80%, transparent 100%)",
          }}
        />

        {/* Text placed at the bottom section directly over the fade */}
        <div
          ref={mobilePanelRef}
          data-touch-scroll
          className="relative z-20 flex min-h-0 h-[100svh] flex-col justify-start overflow-y-auto overscroll-contain px-6 pt-[clamp(8rem,31dvh,18rem)] pb-6"
        >
          <div className="w-full" style={{ marginLeft: "0rem", marginBottom: "2rem",    marginTop: "8.5rem" }} >
            {/* Hello I'am */}
            <p className="wi wi-1 text-white/70 text-base font-light mb-0.5 tracking-wide" >
              Hello I&apos;am
            </p>

            {/* Name */}
            <h1 className="wi wi-2 font-black text-white leading-none mb-3 tracking-tight text-3xl sm:text-4xl" style={{marginBottom: "1rem"}} >
              Munas M K
            </h1>

            {/* Tentang Saya */}
            <h3 className="wi wi-3 text-white font-bold text-xs sm:text-sm mb-1" style={{marginBottom: "0.3rem"}} >
              About Me :
            </h3>
            <p className="wi wi-4 text-white/75 text-[12px] leading-relaxed mb-4 max-w-sm" style={{marginBottom: "1rem"}} >
              Focused on the intersection of visual storytelling, creative direction, and contemporary aesthetics, guided by a strong sense of visual communication and creative strategy.

Areas of work include branding, cinematography, video editing, visual identity, and creative production, bringing concepts to life through distinctive visual narratives.

Professional pursuits also extend to fashion and modelling, with an emphasis on styling, personal presentation, and fashion-oriented visual projects.
            </p>

            {/* 2-column: Pengalaman | Pendidikan */}
            <div className="wi wi-5 grid grid-cols-2 gap-x-4 gap-y-2.5 mb-4" style={{marginBottom: "1rem"}} >
              <div>
                <h3 className="text-white font-bold text-xs mb-0.5" style={{marginBottom: "0.3rem"}} >Experience :</h3>
                <div className="text-white/70 text-[11px] leading-snug space-y-1">
                  <div>
                    <p className="text-white/80 font-semibold">2024 - 2025</p>
                <p>Revyne Studio - Cinematographer
                </p>
                </div>
                <div>
                <p className="text-white/80 font-semibold">2025 - 2026</p>
                <p>Revyne Studio - Graphic Designer</p>
              </div>
                  
                </div>
              </div>

              <div>
                <h3 className="text-white font-bold text-xs mb-0.5" style={{marginBottom: "0.3rem"}}>Freelance :</h3>
                <div className="text-white/70 text-[11px] leading-snug">
                  <p>Pothys</p>
                <p>Rajakumari silks</p>
                <p>Urban Productions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
