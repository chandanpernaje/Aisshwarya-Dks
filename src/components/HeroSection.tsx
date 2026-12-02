import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { PROFILE_DATA } from '../data/profileData';
import type { LightboxImage } from './PhotoLightbox';

interface HeroSectionProps {
  onOpenImage: (image: LightboxImage) => void;
}

const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

export function HeroSection({ onOpenImage }: HeroSectionProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
  });

  const portraitY = useTransform(smoothProgress, [0, 1], [0, 42]);
  const portraitScale = useTransform(smoothProgress, [0, 1], [1, 1.05]);
  const textY = useTransform(smoothProgress, [0, 1], [0, 22]);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-gradient-to-br from-plum-950 via-plum-900 to-[#361651] text-white"
    >
      {/* Subtle sculpted editorial radiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-32 right-[-10%] h-[520px] w-[520px] rounded-full bg-orchid-600/28 blur-[120px]" />
        <div className="absolute -bottom-40 left-[-8%] h-[440px] w-[440px] rounded-full bg-peach-400/14 blur-[110px]" />
        <div className="absolute top-1/2 left-1/2 h-[360px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/10 blur-[120px]" />
        {/* Fine architectural top & bottom framing hairlines */}
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-peach-400/35 to-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100svh-3.75rem)] max-w-6xl items-center px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-22">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Typographic Composition */}
          <motion.div
            style={{ y: textY }}
            className="order-2 text-center lg:order-1 lg:col-span-7 lg:text-left"
          >
            <h1 className="font-serif font-light tracking-[-0.03em] text-white">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.08, ease: EDITORIAL_EASE }}
                  className="inline-block font-serif text-[clamp(1.75rem,3.4vw,2.65rem)] font-light italic tracking-[-0.01em] text-peach-300"
                >
                  {PROFILE_DATA.heroName.prefix}
                </motion.span>
              </span>

              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.92, delay: 0.18, ease: EDITORIAL_EASE }}
                  className="inline-block text-[clamp(3.1rem,7.2vw,5.75rem)] leading-[0.95] font-semibold tracking-[-0.035em] text-white"
                >
                  {PROFILE_DATA.heroName.first}
                </motion.span>
              </span>

              <span className="block overflow-hidden pb-2">
                <motion.span
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.95, delay: 0.28, ease: EDITORIAL_EASE }}
                  className="inline-block text-[clamp(2.85rem,6.5vw,5.25rem)] leading-[0.98] font-light tracking-[-0.03em] text-white/95"
                >
                  {PROFILE_DATA.heroName.last}
                </motion.span>
              </span>
            </h1>

            {/* Sculptural warm peach hairline */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.45, ease: EDITORIAL_EASE }}
              className="mx-auto mt-7 mb-7 h-px w-24 origin-center bg-gradient-to-r from-peach-400/90 via-peach-300 to-transparent lg:mx-0 lg:w-36 lg:origin-left"
            />

            {/* Unboxed editorial role sequence */}
            <ul
              aria-label="Roles"
              className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2.5 text-[0.925rem] font-normal tracking-[0.06em] text-white/85 uppercase sm:gap-x-4 sm:text-[0.975rem] lg:justify-start"
            >
              {PROFILE_DATA.roles.map((role, index) => (
                <motion.li
                  key={role}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.52 + index * 0.08,
                    ease: EDITORIAL_EASE,
                  }}
                  className="inline-flex items-center gap-3 sm:gap-4"
                >
                  <span className="transition-colors duration-200 hover:text-peach-300">
                    {role}
                  </span>
                  {index < PROFILE_DATA.roles.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-peach-400/75"
                    />
                  )}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right Architectural Portrait Arch */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.05, delay: 0.2, ease: EDITORIAL_EASE }}
            style={{ y: portraitY }}
            className="order-1 mx-auto w-full max-w-[300px] sm:max-w-[350px] lg:order-2 lg:col-span-5 lg:max-w-[400px]"
          >
            <div className="group relative">
              {/* Subtle offset architectural hairline arch */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-t-[14rem] rounded-b-[2rem] border border-peach-300/25 transition-transform duration-700 ease-out group-hover:scale-[1.018] sm:-inset-4"
              />
              {/* Soft behind-frame luminosity */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-t-[13rem] rounded-b-[1.5rem] bg-peach-400/18 blur-2xl transition-opacity duration-700 group-hover:opacity-90"
              />

              <button
                type="button"
                onClick={() =>
                  onOpenImage({
                    src: PROFILE_DATA.portraitImage.src,
                    alt: PROFILE_DATA.portraitImage.alt,
                    clarityClass: 'photo-clarity-hero',
                  })
                }
                aria-label={PROFILE_DATA.portraitImage.alt}
                className="relative block w-full cursor-zoom-in overflow-hidden rounded-t-[13.5rem] rounded-b-[1.5rem] border border-white/18 bg-plum-800 shadow-[0_30px_70px_-18px_rgba(10,3,18,0.75)] focus-visible:ring-2 focus-visible:ring-peach-400"
              >
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <motion.img
                    style={{ scale: portraitScale }}
                    src={PROFILE_DATA.portraitImage.src}
                    alt={PROFILE_DATA.portraitImage.alt}
                    width={PROFILE_DATA.portraitImage.width}
                    height={PROFILE_DATA.portraitImage.height}
                    referrerPolicy="no-referrer"
                    fetchPriority="high"
                    className="photo-clarity-hero h-full w-full object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                {/* Delicate warm editorial vignette along bottom edge only */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-plum-950/35 to-transparent"
                />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
