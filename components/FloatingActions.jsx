// components/FloatingActions.jsx
"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { site } from "@/lib/siteConfig";

export default function FloatingActions() {
  const PHONE_DISPLAY = site.phone || "+1 610 862 6680";
  const PHONE_TEL = site.phoneTel || "tel:+16108626680";

  const [nearFooter, setNearFooter] = useState(false);

  useEffect(() => {
    let raf = 0;
    let obs = null;

    const updateNearBottom = () => {
      const doc = document.documentElement;
      const scrolledBottom = window.scrollY + window.innerHeight;
      const thresholdPx = 420;
      const isNearBottom = scrolledBottom >= doc.scrollHeight - thresholdPx;
      setNearFooter((prev) => (prev !== isNearBottom ? isNearBottom : prev));
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        updateNearBottom();
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const tryAttachObserver = () => {
      const footerEl = document.querySelector("footer");
      if (!footerEl) return false;

      obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setNearFooter(true);
        },
        { threshold: 0.01 }
      );

      obs.observe(footerEl);
      return true;
    };

    let tries = 0;
    const t = setInterval(() => {
      tries += 1;
      if (tryAttachObserver() || tries >= 10) clearInterval(t);
    }, 250);

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      clearInterval(t);
      try {
        obs?.disconnect();
      } catch {}
    };
  }, []);

  const wrapperClass = [
    "fixed right-5 bottom-5 z-[60] flex flex-col gap-3",
    "pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)]",
    "transition-all duration-300",
    nearFooter
      ? "opacity-0 translate-y-3 pointer-events-none"
      : "opacity-100 translate-y-0",
  ].join(" ");

  const circleBase =
    "inline-flex items-center justify-center rounded-full shadow-[0_10px_30px_rgba(0,0,0,.25)] active:scale-95 transition";
  const size = "h-12 w-12";

  return (
    <div className={wrapperClass}>
      {/* Call */}
      <a
        href={PHONE_TEL}
        aria-label="Call"
        title={`Call ${PHONE_DISPLAY}`}
        className={`${circleBase} ${size} bg-accent text-black hover:brightness-110`}
      >
        <Phone className="h-5 w-5" />
      </a>
    </div>
  );
}
