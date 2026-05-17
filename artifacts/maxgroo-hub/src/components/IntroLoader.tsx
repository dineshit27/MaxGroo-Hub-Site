import { useEffect, useRef } from "react";
import gsap from "gsap";

interface IntroLoaderProps {
  /** Called when the entire intro animation is complete so the parent can unmount it */
  onComplete?: () => void;
}

const FONTS = [
  "Anton",
  "Bungee Spice",
  "Changa One",
  "BBH Hegarty",
  "Nabla",
  "Limelight",
  "Special Elite",
  "Rock Salt",
  "Bitcount Grid Single Ink",
];

const COLORS = [
  "#1a1a1a", // Initial dark
  "#312e81", // Indigo
  "#1e3a8a", // Blue
  "#134e4a", // Teal
  "#4c1d95", // Violet
  "#701a75", // Fuchsia
  "#831843", // Rose
  "#78350f", // Amber
  "#000000", // Back to Black
];

/**
 * CinematicIntroLoader
 * ─────────────────────
 * Full-screen black overlay that:
 *  1. Rapidly cycles through font families (0.1 s each)
 *  2. Collapses upward (scaleY: 0, expo.inOut)
 *  3. Simultaneously reveals a crimson bottom stripe (scaleY: 2)
 *  4. Calls `onComplete` so the parent can remove it from the DOM
 */
export function IntroLoader({ onComplete }: IntroLoaderProps) {
  const introRef = useRef<HTMLDivElement>(null);
  const redRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const intro = introRef.current;
    const red = redRef.current;
    if (!intro || !red) return;

    const tl = gsap.timeline({
      onComplete: () => {
        // Slight delay before unmount so the red stripe is visible
        gsap.delayedCall(0.15, () => onComplete?.());
      },
    });

    // ── Phase 1: font cycling & bg color change ────────────────────
    FONTS.forEach((font, idx) => {
      tl.to(intro, { 
        duration: 0.18, 
        fontFamily: font,
        backgroundColor: COLORS[idx % COLORS.length],
        ease: "none" 
      });
    });

    // ── Phase 2a: overlay collapses upward ─────────────────────────
    tl.to(intro, {
      duration: 1.4,
      scaleY: 0,
      ease: "expo.inOut",
      backgroundColor: "#000", // Ensure it ends on black before collapsing
    });

    // ── Phase 2b: red stripe expands (overlaps Phase 2a) ───────────
    tl.to(
      red,
      {
        duration: 1.4,
        scaleY: 2,
        ease: "expo.inOut",
      },
      "-=1.5",
    );

    return () => { tl.kill(); };
  }, [onComplete]);

  return (
    <div
      ref={introRef}
      aria-hidden="true"
      id="cinematic-intro"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#000",
        color: "#fff",
        fontFamily: "Anton, sans-serif",
        fontSize: "clamp(1.5rem, 3vw, 3rem)",
        letterSpacing: "0.25em",
        textTransform: "uppercase",
        transformOrigin: "top center",
        overflow: "hidden",
        userSelect: "none",
        pointerEvents: "none",   // let underlying page receive events after fade
      }}
    >
      {/* ── Wordmark / brand text ───────────────────────────────────── */}
      <span
        style={{
          position: "relative",
          zIndex: 2,
          mixBlendMode: "difference",
          letterSpacing: "0.3em",
        }}
      >
        MaxGroo Hub
      </span>

      {/* ── Animated loading bar (thin horizontal pulse) ────────────── */}
      <LoadingBar />

      {/* ── Bottom crimson stripe ───────────────────────────────────── */}
      <div
        ref={redRef}
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: "30%",
          backgroundColor: "#e11d48",   // rose-700 — richer than pure #f21010
          transformOrigin: "bottom center",
          transform: "scaleY(0)",
          zIndex: 1,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {/* Ghost brand mark inside the stripe */}
        <span
          style={{
            fontFamily: "Anton, sans-serif",
            fontSize: "30vw",
            fontWeight: 900,
            lineHeight: "30vh",
            color: "transparent",
            WebkitTextStroke: "1px rgba(255,255,255,0.15)",
            letterSpacing: "-1vw",
            transform: "scaleX(0.5) scaleY(1.5)",
            display: "inline-block",
            whiteSpace: "nowrap",
          }}
        >
          M
        </span>
      </div>
    </div>
  );
}

/** Thin animated progress bar at the bottom of the overlay */
function LoadingBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!barRef.current) return;
    const anim = gsap.to(barRef.current, {
      scaleX: 1,
      duration: FONTS.length * 0.18 + 0.6,  // match font-cycle duration
      ease: "none",
    });
    return () => { anim.kill(); };
  }, []);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: "100%",
        height: 3,
        backgroundColor: "rgba(255,255,255,0.08)",
        zIndex: 10,
      }}
    >
      <div
        ref={barRef}
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(to right, #e11d48, #7c3aed, #06b6d4)",
          transformOrigin: "left center",
          transform: "scaleX(0)",
        }}
      />
    </div>
  );
}

export default IntroLoader;
