import { motion } from 'motion/react';
import { PROFILE_DATA, type InitiativePillar } from '../data/profileData';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

const PILLAR_STYLES: Record<
  InitiativePillar['id'],
  {
    headerBg: string;
    titleColor: string;
    subtitleColor: string;
    ruleColor: string;
    hoverAccent: string;
    dotColor: string;
    cardBorderHover: string;
  }
> = {
  curiosity: {
    headerBg: 'bg-gradient-to-br from-[#F4A27F] via-[#F29B76] to-[#E98A63]',
    titleColor: 'text-plum-950',
    subtitleColor: 'text-plum-950/80',
    ruleColor: 'bg-plum-950/25',
    hoverAccent: 'group-hover/item:text-[#B85732]',
    dotColor: 'bg-[#E88961]',
    cardBorderHover: 'hover:border-peach-400/70',
  },
  connectivity: {
    headerBg: 'bg-gradient-to-br from-[#6149C0] via-[#5740B5] to-[#47319E]',
    titleColor: 'text-white',
    subtitleColor: 'text-white/85',
    ruleColor: 'bg-white/30',
    hoverAccent: 'group-hover/item:text-violet-600',
    dotColor: 'bg-violet-600',
    cardBorderHover: 'hover:border-violet-600/45',
  },
  community: {
    headerBg: 'bg-gradient-to-br from-[#B8336A] via-[#A92A5F] to-[#8E204E]',
    titleColor: 'text-white',
    subtitleColor: 'text-white/85',
    ruleColor: 'bg-white/30',
    hoverAccent: 'group-hover/item:text-rose-600',
    dotColor: 'bg-rose-600',
    cardBorderHover: 'hover:border-rose-600/45',
  },
};

export function InitiativesSection() {
  return (
    <section
      id="initiatives"
      className="relative bg-canvas py-20 text-ink sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
          className="mb-14 sm:mb-16"
        >
          <h2 className="font-serif text-[clamp(2.25rem,4.5vw,3.35rem)] leading-[1.08] font-medium tracking-[-0.025em] text-plum-900">
            {PROFILE_DATA.initiatives.heading}
          </h2>
          <div
            aria-hidden="true"
            className="mt-4 h-[2px] w-14 bg-gradient-to-r from-peach-400 via-violet-600 to-rose-600"
          />
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-7">
          {PROFILE_DATA.initiatives.pillars.map((pillar, pillarIdx) => {
            const theme = PILLAR_STYLES[pillar.id];

            return (
              <motion.article
                key={pillar.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.85,
                  delay: pillarIdx * 0.12,
                  ease: EDITORIAL_EASE,
                }}
                className={`group flex flex-col overflow-hidden rounded-t-[5.5rem] rounded-b-[1.75rem] border border-hairline bg-white shadow-[0_18px_45px_-28px_rgba(38,16,58,0.22)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-24px_rgba(38,16,58,0.26)] sm:rounded-t-[7.25rem] ${theme.cardBorderHover}`}
              >
                {/* Sculpted Pillar Arch Header */}
                <header
                  className={`relative px-7 pt-12 pb-8 text-center sm:px-8 sm:pt-14 sm:pb-9 ${theme.headerBg}`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2.5 rounded-t-[4.85rem] rounded-b-xl border border-white/20 sm:rounded-t-[6.5rem]"
                  />
                  <h3
                    className={`relative font-serif text-[1.7rem] leading-tight font-semibold tracking-[-0.02em] sm:text-[1.85rem] ${theme.titleColor}`}
                  >
                    {pillar.title}
                  </h3>
                  <div
                    aria-hidden="true"
                    className={`relative mx-auto my-3.5 h-px w-10 ${theme.ruleColor}`}
                  />
                  <p
                    className={`relative mx-auto max-w-[26ch] text-[0.925rem] leading-[1.55] font-medium ${theme.subtitleColor}`}
                  >
                    {pillar.subtitle}
                  </p>
                </header>

                {/* Hairline-divided Initiative Entries */}
                <ul className="flex-1 divide-y divide-hairline/85 px-6 py-3 sm:px-7 sm:py-4">
                  {pillar.entries.map((entry) => (
                    <li
                      key={entry.name}
                      className="group/item py-4.5 transition-colors first:pt-4 last:pb-5"
                    >
                      <div className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full opacity-75 transition-transform duration-300 group-hover/item:scale-125 group-hover/item:opacity-100 ${theme.dotColor}`}
                        />
                        <div className="transition-transform duration-300 ease-out group-hover/item:translate-x-0.5">
                          <strong
                            className={`block font-sans text-[0.98rem] leading-[1.35] font-semibold tracking-[-0.01em] text-plum-900 transition-colors duration-200 ${theme.hoverAccent}`}
                          >
                            {entry.name}
                          </strong>
                          <span className="mt-1 block text-[0.9rem] leading-[1.58] text-muted">
                            {entry.detail}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
