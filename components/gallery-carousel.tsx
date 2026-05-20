"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { GallerySlide } from "@/components/data";

export function GalleryCarousel({ slides }: { slides: GallerySlide[] }) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const showSlide = (index: number) => {
    setActiveSlide((index + slides.length) % slides.length);
  };

  return (
    <div className="relative h-[clamp(250px,68vw,430px)] overflow-hidden rounded-[8px_8px_8px_70px] bg-ink md:h-[clamp(360px,48vw,620px)] md:rounded-[8px_8px_8px_120px]">
      <div
        className="flex h-full transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)]"
        style={{ transform: `translateX(${activeSlide * -100}%)` }}
      >
        {slides.map((slide) => (
          <figure className="relative h-full min-w-full overflow-hidden bg-neutral-200" key={slide.title}>
            <Image className="object-cover" src={slide.src} alt={slide.alt} fill sizes="100vw" priority={slide.title === "接待等候区"} />
            <figcaption className="absolute bottom-4 left-4 max-w-[min(430px,calc(100%-32px))] rounded-brand bg-ink/70 p-3 text-paper backdrop-blur md:bottom-9 md:left-10 md:p-4">
              <b className="mb-1 block font-display text-[clamp(18px,2.4vw,28px)] font-medium">{slide.title}</b>
              <span className="block text-sm leading-relaxed text-paper/80 md:text-base">{slide.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <button
        className="absolute left-4 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-paper/60 bg-ink/50 text-2xl text-paper backdrop-blur transition hover:scale-105 hover:bg-ink/70 md:left-5 md:h-11 md:w-11"
        type="button"
        onClick={() => showSlide(activeSlide - 1)}
        aria-label="上一张"
      >
        ‹
      </button>
      <button
        className="absolute right-4 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-paper/60 bg-ink/50 text-2xl text-paper backdrop-blur transition hover:scale-105 hover:bg-ink/70 md:right-5 md:h-11 md:w-11"
        type="button"
        onClick={() => showSlide(activeSlide + 1)}
        aria-label="下一张"
      >
        ›
      </button>
      <div className="absolute bottom-5 right-5 z-10 flex gap-2.5 md:bottom-9 md:right-10" aria-label="店内环境轮播导航">
        {slides.map((slide, index) => (
          <button
            className={`h-2.5 rounded-full border border-paper/80 transition-all ${
              index === activeSlide ? "w-7 bg-paper" : "w-2.5 bg-paper/30"
            }`}
            key={slide.title}
            type="button"
            onClick={() => showSlide(index)}
            aria-label={slide.title}
          />
        ))}
      </div>
    </div>
  );
}
