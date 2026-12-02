import { motion } from 'motion/react';
import { PROFILE_DATA } from '../data/profileData';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

export function MilestonesSection() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-plum-900 via-plum-950 to-[#140720] text-white">
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 right-[10%] h-72 w-72 rounded-full bg-orchid-600/22 blur-[110px]" />
        <div className="absolute bottom-0 left-[12%] h-64 w-64 rounded-full bg-peach-400/10 blur-[100px]" />
      </div>

      <section
        id="milestones"
        className="relative py-20 sm:py-28 lg:py-30"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
            className="mb-14 sm:mb-16"
          >
            <h2 className="font-serif text-[clamp(2.25rem,4.5vw,3.35rem)] leading-[1.08] font-medium tracking-[-0.025em] text-white">
              {PROFILE_DATA.milestones.heading}
            </h2>
            <div
              aria-hidden="true"
              className="mt-4 h-[2px] w-14 bg-peach-400"
            />
          </motion.div>

          <ul className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {PROFILE_DATA.milestones.items.map((item, idx) => (
              <motion.li
                key={item.description}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.78,
                  delay: idx * 0.1,
                  ease: EDITORIAL_EASE,
                }}
                className="group relative pt-6"
              >
                {/* Animated top editorial accent rule */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 right-0 left-0 h-px bg-white/14"
                />
                <motion.div
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.85,
                    delay: 0.15 + idx * 0.1,
                    ease: EDITORIAL_EASE,
                  }}
                  className="absolute top-0 left-0 h-[2px] w-12 origin-left bg-peach-400 transition-all duration-500 ease-out group-hover:w-full group-hover:bg-peach-300"
                />

                <div className="transition-transform duration-400 ease-out group-hover:-translate-y-0.5">
                  <small className="block font-sans text-[0.78rem] font-semibold tracking-[0.14em] text-peach-300 uppercase tabular-nums">
                    {item.tag}
                  </small>
                  <p className="mt-3.5 text-[1.02rem] leading-[1.68] font-normal text-white/88 transition-colors duration-200 group-hover:text-white">
                    {item.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* Poised Minimal Editorial Footer */}
      <footer className="relative border-t border-white/10 py-9 text-center">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <p className="font-serif text-[1.05rem] font-light tracking-[0.02em] text-white/75">
            {PROFILE_DATA.fullName}
          </p>
          <p className="mt-2 font-sans text-[0.75rem] font-normal tracking-[0.04em] text-white/45">
            Design by{' '}
            <a
              href="https://www.taarruni.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-peach-300 hover:decoration-peach-300/60"
            >
              www.taarruni.com
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
