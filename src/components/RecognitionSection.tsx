import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { PROFILE_DATA } from '../data/profileData';
import type { LightboxImage } from './PhotoLightbox';

interface RecognitionSectionProps {
  onOpenImage: (image: LightboxImage) => void;
}

const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

export function RecognitionSection({ onOpenImage }: RecognitionSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
  });

  const photoY = useTransform(smoothProgress, [0, 1], [18, -18]);

  return (
    <section
      id="recognition"
      ref={sectionRef}
      className="relative overflow-hidden bg-canvas-tint py-20 text-ink sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-hairline"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Sculpted Desk Portrait with Clarity Enhancement */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
            style={{ y: photoY }}
            className="mx-auto w-full max-w-[400px] lg:col-span-5 lg:max-w-none"
          >
            <div className="group relative">
              {/* Architectural offset frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-tl-[4.75rem] rounded-tr-[1.5rem] rounded-br-[4.75rem] rounded-bl-[1.5rem] border border-plum-800/18 transition-transform duration-700 ease-out group-hover:scale-[1.015] sm:-inset-3.5"
              />

              <button
                type="button"
                onClick={() =>
                  onOpenImage({
                    src: PROFILE_DATA.deskImage.src,
                    alt: PROFILE_DATA.deskImage.alt,
                    clarityClass: 'photo-clarity-desk',
                  })
                }
                aria-label={PROFILE_DATA.deskImage.alt}
                className="relative block w-full cursor-zoom-in overflow-hidden rounded-tl-[4.25rem] rounded-tr-[1.25rem] rounded-br-[4.25rem] rounded-bl-[1.25rem] border border-white/80 bg-plum-900 shadow-[0_28px_65px_-22px_rgba(38,16,58,0.34)] focus-visible:ring-2 focus-visible:ring-peach-400"
              >
                <div className="aspect-square w-full overflow-hidden">
                  <img
                    src={PROFILE_DATA.deskImage.src}
                    alt={PROFILE_DATA.deskImage.alt}
                    width={PROFILE_DATA.deskImage.width}
                    height={PROFILE_DATA.deskImage.height}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="photo-clarity-desk h-full w-full object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
                </div>
              </button>
            </div>
          </motion.div>

          {/* Right: Awards & Podcast Appearances */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
            >
              <h2 className="font-serif text-[clamp(2.25rem,4.5vw,3.35rem)] leading-[1.08] font-medium tracking-[-0.025em] text-plum-900">
                {PROFILE_DATA.recognition.awardsHeading}
              </h2>
              <div
                aria-hidden="true"
                className="mt-4 h-[2px] w-14 bg-gradient-to-r from-peach-400 to-rose-600/70"
              />
            </motion.div>

            {/* Editorial Hairline Awards List */}
            <ul className="mt-8 border-t border-hairline">
              {PROFILE_DATA.recognition.awards.map((award, idx) => (
                <motion.li
                  key={award}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.08 * idx,
                    ease: EDITORIAL_EASE,
                  }}
                  className="group relative border-b border-hairline py-4.5 sm:py-5"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-serif text-[1.2rem] leading-snug font-medium tracking-[-0.015em] text-plum-900 transition-all duration-300 ease-out group-hover:translate-x-2 group-hover:text-orchid-600 sm:text-[1.42rem]">
                      {award}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rotate-45 bg-peach-400/50 transition-all duration-300 group-hover:scale-125 group-hover:bg-peach-500"
                    />
                  </div>
                  {/* Sliding peach hover hairline */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 -bottom-px left-0 h-[1.5px] origin-left scale-x-0 bg-gradient-to-r from-peach-400 to-rose-600 transition-transform duration-500 ease-out group-hover:scale-x-100"
                  />
                </motion.li>
              ))}
            </ul>

            {/* Podcast Appearances (Clean Editorial Typography, Zero Pills) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.8, delay: 0.16, ease: EDITORIAL_EASE }}
              className="mt-11 sm:mt-12"
            >
              <h3 className="font-sans text-[0.825rem] font-semibold tracking-[0.14em] text-muted uppercase">
                {PROFILE_DATA.recognition.podcastsHeading}
              </h3>

              <ul className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                {PROFILE_DATA.recognition.podcasts.map((podcast, idx) => (
                  <li
                    key={podcast}
                    className="inline-flex items-center gap-6"
                  >
                    <span className="group relative inline-block font-serif text-[1.25rem] font-medium tracking-[-0.015em] text-plum-900 transition-colors duration-200 hover:text-orchid-600 sm:text-[1.35rem]">
                      {podcast}
                      <span
                        aria-hidden="true"
                        className="mt-1 block h-px w-full origin-left bg-peach-400/65 transition-transform duration-300 group-hover:scale-x-110 group-hover:bg-orchid-600"
                      />
                    </span>
                    {idx < PROFILE_DATA.recognition.podcasts.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="h-4 w-px bg-plum-800/20"
                      />
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
