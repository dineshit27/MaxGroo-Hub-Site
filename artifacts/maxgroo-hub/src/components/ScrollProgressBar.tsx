import { useEffect, useState } from "react";

/**
 * ScrollProgressBar
 * A fixed vertical gradient progress bar on the right edge of the viewport.
 * Fills from top to bottom as the user scrolls down the page.
 */
export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalPageHeight =
        document.body.scrollHeight - window.innerHeight;
      if (totalPageHeight <= 0) return;
      const newProgress = (window.pageYOffset / totalPageHeight) * 100;
      setProgress(Math.min(newProgress, 100));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run once on mount so the bar reflects any initial scroll position
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Track — subtle translucent background strip */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          width: 6,
          height: "100%",
          background: "rgba(255, 255, 255, 0.05)",
          zIndex: 9999,
          pointerEvents: "none",
        }}
      />

      {/* Fill — violet → indigo → cyan → emerald gradient */}
      <div
        aria-hidden="true"
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          width: 6,
          height: `${progress}%`,
          background:
            "linear-gradient(to bottom, #7c3aed, #4f46e5, #06b6d4, #10b981)",
          zIndex: 10000,
          pointerEvents: "none",
          opacity: progress > 0 ? 1 : 0,
          transition: "height 0.05s linear, opacity 0.3s ease",
          borderRadius: "0 0 4px 4px",
          boxShadow:
            progress > 0
              ? "0 0 8px rgba(99,102,241,0.7), 0 0 16px rgba(6,182,212,0.4)"
              : "none",
        }}
      />
    </>
  );
}

export default ScrollProgressBar;
