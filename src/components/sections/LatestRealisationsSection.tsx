import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "@/lib/router-compat";
import StaggerChildren, { fadeUpItem } from "@/components/animations/StaggerChildren";
import { POLES } from "@/lib/poles";
import { REALISATIONS } from "@/lib/realisations";

// REALISATIONS is sorted most recent first.
const LATEST = REALISATIONS.slice(0, 3);

const LatestRealisationsSection = () => (
  <section
    aria-labelledby="latest-realisations-title"
    className="bg-surface-bg pt-24 lg:pt-32"
  >
    <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
      <StaggerChildren staggerDelay={0.08}>
        <motion.div
          variants={fadeUpItem}
          className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6 mb-10 lg:mb-14"
        >
          <h2
            id="latest-realisations-title"
            className="font-display font-semibold text-text-primary text-[clamp(34px,4.2vw,56px)] leading-[1.05] tracking-[-0.035em]"
          >
            Nos dernières <span className="text-logo-base-deep">réalisations.</span>
          </h2>
          <Link
            to="/realisations"
            className="group inline-flex items-center gap-2 text-[15px] font-semibold text-text-primary underline decoration-border-subtle underline-offset-4 hover:decoration-logo-base-deep"
          >
            Toutes nos réalisations
            <ArrowRight
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transform-none"
              aria-hidden="true"
            />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LATEST.map((r) => {
            const pole = POLES.find((p) => p.key === r.pole);
            return (
              <motion.article
                key={r.slug}
                variants={fadeUpItem}
                className="group relative flex flex-col overflow-hidden rounded-3xl bg-white border border-border-subtle shadow-soft-sm focus-within:ring-2 focus-within:ring-logo-base-deep"
              >
                <div className="aspect-[16/10] overflow-hidden bg-surface-elevated">
                  <img
                    src={r.image}
                    alt={r.imageAlt}
                    width={1600}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 lg:p-7">
                  <p className="mb-3 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-text-muted">
                    <span style={{ color: pole?.baseColorOnLight }}>{pole?.label}</span>
                    {" · "}
                    {r.date}
                  </p>
                  <h3 className="font-display font-semibold tracking-[-0.02em] leading-[1.2] text-text-primary text-[21px] mb-3">
                    <Link
                      to={r.articleSlug ? `/blog/${r.articleSlug}` : "/realisations"}
                      className="outline-none after:absolute after:inset-0"
                    >
                      {r.title}
                    </Link>
                  </h3>
                  <p className="mt-auto text-[14px] text-text-secondary">{r.client}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </StaggerChildren>
    </div>
  </section>
);

export default LatestRealisationsSection;
