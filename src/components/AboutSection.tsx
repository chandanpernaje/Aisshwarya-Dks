import { motion } from 'motion/react';
import { PROFILE_DATA } from '../data/profileData';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-canvas py-20 text-ink sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Biography + Growth Progression */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
            >
              <h2 className="font-serif text-[clamp(2.25rem,4.5vw,3.35rem)] leading-[1.08] font-medium tracking-[-0.025em] text-plum-900">
                {PROFILE_DATA.about.heading}
              </h2>
              <div
                aria-hidden="true"
                className="mt-4 h-[2px] w-14 bg-gradient-to-r from-peach-400 to-rose-600/60"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, delay: 0.1, ease: EDITORIAL_EASE }}
              className="mt-8 max-w-[60ch] text-[1.05rem] leading-[1.82] font-normal text-muted sm:text-[1.125rem]"
            >
              {PROFILE_DATA.about.bio}
            </motion.p>
          </div>

          {/* Right column: Sculpted Core Mission Monolith */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.14, ease: EDITORIAL_EASE }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-t-[7.5rem] rounded-b-[1.75rem] border border-plum-700/40 bg-gradient-to-b from-plum-900 via-plum-950 to-[#180826] px-7 pt-14 pb-10 text-white shadow-[0_28px_65px_-22px_rgba(35,14,53,0.45)] sm:rounded-t-[11rem] sm:px-10 sm:pt-18 sm:pb-12">
              {/* Soft radial glow inside the arch */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 left-1/2 h-48 w-64 -translate-x-1/2 rounded-full bg-orchid-600/30 blur-3xl"
              />
              {/* Delicate inner arch hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-t-[6.75rem] rounded-b-[1.25rem] border border-white/10 sm:rounded-t-[10.25rem]"
              />

              <div className="relative">
                <h3 className="text-center font-serif text-[1.65rem] font-medium tracking-[-0.015em] text-peach-300 sm:text-[1.85rem]">
                  {PROFILE_DATA.about.missionHeading}
                </h3>

                <div
                  aria-hidden="true"
                  className="mx-auto mt-4 mb-8 h-px w-12 bg-peach-400/55"
                />

                <ul className="divide-y divide-white/12">
                  {PROFILE_DATA.about.missionItems.map((item, idx) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{
                        duration: 0.7,
                        delay: 0.22 + idx * 0.1,
                        ease: EDITORIAL_EASE,
                      }}
                      className="group flex items-start gap-3.5 py-5 first:pt-0 last:pb-0"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-peach-400 transition-transform duration-300 group-hover:scale-125"
                      />
                      <span className="text-[0.985rem] leading-[1.68] font-normal text-white/88 transition-colors duration-200 group-hover:text-white sm:text-[1.02rem]">
                        {item}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
