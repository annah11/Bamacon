import { useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { usePageTransition } from "@/hooks/usePageTransition";
import { gsap, useGSAP } from "@/lib/gsap";

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const { isReady } = usePageTransition();

  useGSAP(
    () => {
      const scrollTrigger = {
        trigger: rootRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      };
      gsap.to("[data-hero-media]", {
        yPercent: 22,
        ease: "none",
        scrollTrigger,
      });
      gsap.to("[data-hero-content]", {
        yPercent: -18,
        opacity: 0,
        ease: "none",
        scrollTrigger,
      });
    },
    { scope: rootRef },
  );

  useGSAP(
    () => {
      if (!isReady) return;
      gsap
        .timeline()
        .from("[data-hero-frame]", {
          clipPath: "inset(18% 22% 18% 22% round 24px)",
          duration: 1.9,
          ease: "expo.inOut",
        })
        .from(
          "[data-hero-video]",
          { scale: 1.45, duration: 2.4, ease: "expo.out" },
          "<0.2",
        )
        .from(
          "[data-hero-line]",
          { yPercent: 115, duration: 1.5, stagger: 0.1 },
          "-=1.9",
        )
        .from(
          "[data-hero-fade]",
          { y: 24, opacity: 0, duration: 1.2, stagger: 0.08 },
          "-=1.2",
        );
    },
    { dependencies: [isReady], scope: rootRef, revertOnUpdate: true },
  );

  return (
    <section
      ref={rootRef}
      className="relative h-svh min-h-170 overflow-hidden bg-ink text-ivory"
    >
      <div data-hero-frame className="absolute inset-0 overflow-hidden">
        <div data-hero-media className="absolute inset-0">
          <video
            data-hero-video
            className="size-full object-cover filter-none"
            src="/videos/hero.mp4"
            poster="/images/hero-poster.webp"
            autoPlay
            muted
            loop
            playsInline
          />
          <div className="absolute inset-0 bg-linear-to-b from-ink/75 via-ink/15 to-ink/90 md:bg-none" />
        </div>
      </div>

      <div
        data-hero-content
        className="container-luxe relative flex h-full flex-col justify-end pb-8 md:pb-12"
      >
        <div data-hero-fade>
          <SectionLabel className="text-sm tracking-[0.2em] text-white 5 md:text-base">
            Welcome to Bamacon Real Estate
          </SectionLabel>
        </div>

        <h1 className="mt-6 font-display text-[clamp(3.6rem,11vw,12rem)] leading-[0.86] tracking-[-0.02em]">
          <span className="block overflow-hidden pb-[0.05em]">
            <span data-hero-line className="block">
              We are building
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.05em]">
            <span data-hero-line className="block">
              your <em className="text-gold">dream</em> home
            </span>
          </span>
        </h1>

        <div className="mt-10 grid gap-8 border-t border-ivory/15 pt-6 md:grid-cols-12 md:items-center">
          <p
            data-hero-fade
            className="max-w-lg text-base/relaxed text-ivory/90 md:col-span-5 md:text-lg/relaxed"
          >
            The premier property developer in Ethiopia — premium apartments,
            commercial spaces and world-class amenities across Addis Ababa.
          </p>
          <div data-hero-fade className="flex flex-wrap gap-3 md:col-span-4">
            <ButtonLink to="/projects">View all projects</ButtonLink>
          </div>
          <div
            data-hero-fade
            className="hidden items-center gap-4 justify-self-end md:col-span-3 md:flex"
          >
            <span className="eyebrow text-ivory/60">Scroll to explore</span>
            <span className="relative h-12 w-px overflow-hidden bg-ivory/20">
              <span className="animate-scroll-cue absolute inset-0 bg-gold" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
