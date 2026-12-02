import { motion } from 'motion/react';
import { PROFILE_DATA } from '../data/profileData';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

export function ValuesSection() {
  return (
    <section
      id="values"
      className="relative overflow-hidden bg-gradient-to-br from-orchid-600 via-[#572166] to-plum-900 py-20 text-white sm:py-28 lg:py-32"
    >
      {/* Subtle ambient illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 left-[12%] h-72 w-72 rounded-full bg-peach-400/12 blur-[100px]" />
        <div className="absolute -bottom-28 right-[8%] h-80 w-80 rounded-full bg-violet-600/20 blur-[110px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-peach-300/25 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
          className="mb-14 sm:mb-16"
        >
          <h2 className="font-serif text-[clamp(2.25rem,4.5vw,3.35rem)] leading-[1.08] font-medium tracking-[-0.025em] text-white">
            {PROFILE_DATA.values.heading}
          </h2>
          <div
            aria-hidden="true"
            className="mt-4 h-[2px] w-14 bg-peach-400"
          />
        </motion.div>

        <div className="grid grid-cols-1 divide-y divide-white/16 border-y border-white/16 md:grid-cols-3 md:divide-x md:divide-y-0">
          {PROFILE_DATA.values.items.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.8,
                delay: idx * 0.12,
                ease: EDITORIAL_EASE,
              }}
              className="group relative py-9 transition-colors duration-300 md:px-8 md:py-11 first:md:pl-0 last:md:pr-0 lg:px-10"
            >
              <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
                <h3 className="font-serif text-[1.65rem] font-medium tracking-[-0.02em] text-peach-300 sm:text-[1.85rem]">
                  {item.title}
                </h3>
                <div
                  aria-hidden="true"
                  className="mt-4 h-px w-10 bg-peach-400/60 transition-all duration-500 ease-out group-hover:w-20 group-hover:bg-peach-300"
                />
                <p className="mt-6 text-[1rem] leading-[1.78] font-normal text-white/85 transition-colors duration-300 group-hover:text-white sm:text-[1.04rem]">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
