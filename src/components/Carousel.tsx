"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const SLIDES = [
  {
    title: "Curated Elegance",
    subtitle: "Discover premium products handpicked for the discerning buyer",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=85",
    accent: "#D4A853",
    tag: "NEW SEASON",
  },
  {
    title: "Crafted With Care",
    subtitle: "Every product tells a story of quality and attention to detail",
    image: "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1920&q=85",
    accent: "#E8B866",
    tag: "EXCLUSIVE",
  },
  {
    title: "Innovation Meets Style",
    subtitle: "Where cutting-edge technology blends with timeless aesthetics",
    image: "https://images.unsplash.com/photo-1483058712412-4245e9b90334?w=1920&q=85",
    accent: "#7EB8DA",
    tag: "TRENDING",
  },
  {
    title: "The Finer Things",
    subtitle: "Luxury essentials designed for modern living at its finest",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=85",
    accent: "#C9A96E",
    tag: "PREMIUM",
  },
];

export default function Carousel() {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setCurrent(index);
      setTimeout(() => setIsTransitioning(false), 800);
    },
    [isTransitioning]
  );

  useEffect(() => {
    const timer = setInterval(() => {
      goToSlide((current + 1) % SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [current, goToSlide]);

  return (
    <div className="relative w-full h-[60vh] sm:h-[70vh] md:h-[85vh] overflow-hidden">
      {SLIDES.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            i === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* Background image */}
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            className={`object-cover transition-transform duration-[8000ms] ease-out ${
              i === current ? "scale-110" : "scale-100"
            }`}
            sizes="100vw"
            priority={i === 0}
            quality={85}
          />

          {/* Dark overlays for text readability */}
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--dark-bg)] via-transparent to-black/20" />

          {/* Subtle vignette */}
          <div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.4) 100%)",
            }}
          />

          {/* Content */}
          <div className="relative z-10 h-full flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
              <div className="max-w-xl lg:max-w-2xl">
                <span
                  className={`inline-block mb-4 sm:mb-6 text-[10px] sm:text-xs font-bold tracking-[0.3em] px-3 sm:px-4 py-1 sm:py-1.5 border transition-all duration-700 ${
                    i === current
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-4"
                  }`}
                  style={{
                    color: slide.accent,
                    borderColor: `${slide.accent}44`,
                    backgroundColor: `${slide.accent}10`,
                    transitionDelay: "200ms",
                    borderRadius: "2px",
                  }}
                >
                  {slide.tag}
                </span>
                <h1
                  className={`font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-white mb-4 sm:mb-6 leading-[1.05] transition-all duration-700 ${
                    i === current
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: "350ms" }}
                >
                  {slide.title}
                </h1>
                <p
                  className={`text-white/60 text-base sm:text-lg md:text-xl max-w-sm sm:max-w-md leading-relaxed transition-all duration-700 ${
                    i === current
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: "500ms" }}
                >
                  {slide.subtitle}
                </p>
                <div
                  className={`mt-6 sm:mt-10 transition-all duration-700 ${
                    i === current
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: "650ms" }}
                >
                  <a href="#products" className="btn-primary text-xs sm:text-sm">
                    Explore Collection
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Bottom progress bar + dots */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        {/* Progress bar */}
        <div className="h-[2px] bg-white/10">
          <div
            className="h-full transition-all duration-500 ease-out"
            style={{
              width: `${((current + 1) / SLIDES.length) * 100}%`,
              background: "linear-gradient(90deg, var(--gold), var(--gold-light))",
            }}
          />
        </div>

        {/* Controls row */}
        <div className="bg-gradient-to-t from-black/40 to-transparent pt-4 pb-5 sm:pb-6 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            {/* Dots */}
            <div className="flex items-center gap-2 sm:gap-3">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goToSlide(i)}
                  className={`transition-all duration-300 ${
                    i === current
                      ? "w-8 h-2 bg-[var(--gold)]"
                      : "w-2 h-2 bg-white/30 hover:bg-white/50"
                  }`}
                  style={{ borderRadius: "1px" }}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            {/* Slide counter */}
            <div className="text-xs text-white/30 font-medium tracking-wider">
              <span className="text-[var(--gold)]">{String(current + 1).padStart(2, "0")}</span>
              <span className="mx-1.5 sm:mx-2">/</span>
              <span>{String(SLIDES.length).padStart(2, "0")}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
