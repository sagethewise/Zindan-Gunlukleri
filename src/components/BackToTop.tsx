"use client";
import { usePathname } from "next/navigation";
import { localeFromPath } from "@/lib/i18n";
import { useEffect, useState } from "react";

export default function BackToTop({ threshold = 400 }: { threshold?: number }) {
  const locale = localeFromPath(usePathname());
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setVisible(window.scrollY > threshold);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={scrollTop}
      aria-label={{tr:"Sayfanın başına dön",en:"Back to top",de:"Nach oben"}[locale]}
      className="fixed bottom-3 right-3 md:bottom-4 md:right-4 z-50 rounded-full shadow-lg bg-green-600 text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition h-12 w-12 flex items-center justify-center"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
        <path d="M12 5l7 7-1.41 1.41L13 9.83V19h-2V9.83l-4.59 4.58L5 12l7-7z" />
      </svg>
    </button>
  );
}
