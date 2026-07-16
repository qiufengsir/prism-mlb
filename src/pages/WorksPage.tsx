import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Sparkles,
  Trash2,
  ExternalLink,
  Users,
  Layers,
} from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SEO } from "@/components/SEO";
import { useStore } from "@/store/useStore";
import { useTranslation } from "@/hooks/useTranslation";
import {
  WORK_CATEGORIES,
  sortWorksByPriority,
  type Work,
  type WorkStatus,
} from "@/data/initialData";
import { formatText } from "@/i18n";

function WorkDetailModal({
  work,
  onClose,
}: {
  work: Work;
  onClose: () => void;
}) {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0, y: 30 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="bg-surface border border-white/[0.08] rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        <div className="relative aspect-video">
          <img
            src={work.cover}
            alt={work.title}
            className="w-full h-full object-cover rounded-t-2xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-t-2xl" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2.5 bg-black/50 backdrop-blur-sm rounded-full text-white hover:bg-black/70 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-secondary/90 text-white text-xs font-semibold rounded-lg">
              {t.works.categories[work.category] ?? work.category}
            </span>
            <span className="px-3 py-1 bg-white/15 backdrop-blur-sm text-white text-xs font-medium rounded-lg">
              {t.works.status[work.status]}
            </span>
          </div>
        </div>
        <div className="p-8">
          {work.tier === "flagship" && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 mb-4 text-xs font-semibold tracking-wide uppercase rounded-lg bg-accent/[0.12] text-accent border border-accent/[0.2]">
              <Sparkles className="w-3.5 h-3.5" />
              {t.works.tiers.flagship}
            </span>
          )}
          <h2 className="font-display text-2xl font-bold text-textPrimary mb-3 tracking-tight">
            {work.title}
          </h2>
          <p className="text-textSecondary leading-relaxed mb-7">
            {work.description}
          </p>

          <div className="mb-7">
            <h3 className="text-sm font-semibold text-textPrimary mb-3 uppercase tracking-wider opacity-70">
              {t.works.techStack}
            </h3>
            <div className="flex flex-wrap gap-2">
              {work.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 bg-primary/[0.08] text-primary text-sm rounded-lg font-medium border border-primary/[0.1]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-sm font-semibold text-textPrimary mb-3 uppercase tracking-wider opacity-70 flex items-center gap-2">
              <Users className="w-4 h-4" />
              {t.works.members}
            </h3>
            <div className="flex flex-wrap gap-2">
              {work.members.map((member) => (
                <span
                  key={member}
                  className="px-3 py-1.5 bg-white/[0.04] text-textSecondary text-sm rounded-lg border border-white/[0.06]"
                >
                  {member}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-white/[0.04] pt-5">
            <span className="text-sm text-textMuted">{work.date}</span>
            {work.link ? (
              <a
                href={work.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all"
              >
                {t.works.viewWork}
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <span className="text-sm text-textMuted">{t.works.linkSoon}</span>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function StatusBadge({ status }: { status: WorkStatus }) {
  const { t } = useTranslation();
  const styles: Record<WorkStatus, string> = {
    live: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
    demo: "bg-sky-500/15 text-sky-400 border-sky-500/20",
    wip: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  };

  return (
    <span
      className={`text-xs font-medium px-2.5 py-1 rounded-lg border ${styles[status]}`}
    >
      {t.works.status[status]}
    </span>
  );
}

function FlagshipCard({
  work,
  onOpen,
}: {
  work: Work;
  onOpen: () => void;
}) {
  const { t } = useTranslation();

  return (
    <AnimatedSection className="mb-14">
      <div className="flex items-center gap-2 mb-5">
        <Sparkles className="w-4 h-4 text-accent" />
        <h2 className="text-sm font-semibold tracking-wider uppercase text-accent">
          {t.works.flagshipLabel}
        </h2>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-surface group"
      >
        <div className="grid md:grid-cols-2 min-h-[280px] md:min-h-[360px]">
          <button
            type="button"
            onClick={onOpen}
            className="relative aspect-[16/10] md:aspect-auto overflow-hidden text-left"
          >
            <img
              src={work.cover}
              alt={work.title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-surface/80 hidden md:block" />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent md:hidden" />
          </button>
          <div className="relative flex flex-col justify-center p-6 md:p-10 lg:p-12">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold tracking-wide uppercase rounded-lg bg-accent/[0.12] text-accent border border-accent/[0.2]">
                <Sparkles className="w-3.5 h-3.5" />
                {t.works.tiers.flagship}
              </span>
              <StatusBadge status={work.status} />
              <span className="text-xs text-textMuted px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                {t.works.categories[work.category] ?? work.category}
              </span>
            </div>
            <h3
              className="font-display text-2xl md:text-3xl font-bold text-textPrimary mb-3 tracking-tight cursor-pointer hover:text-primary transition-colors"
              onClick={onOpen}
            >
              {work.title}
            </h3>
            <p className="text-textSecondary leading-relaxed mb-6 max-w-md">
              {work.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-7">
              {work.techStack.slice(0, 5).map((tech) => (
                <span
                  key={tech}
                  className="text-xs bg-primary/[0.08] text-primary px-2.5 py-1 rounded-lg border border-primary/[0.1]"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpen}
                className="px-5 py-2.5 rounded-xl border border-white/[0.1] text-textPrimary text-sm font-medium hover:bg-white/[0.04] transition-all"
              >
                {t.common.viewDetails}
              </button>
              {work.link && (
                <a
                  href={work.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all"
                >
                  {t.works.viewWork}
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatedSection>
  );
}

function WorkCard({
  work,
  index,
  onOpen,
  onRemove,
}: {
  work: Work;
  index: number;
  onOpen: () => void;
  onRemove: () => void;
}) {
  const { t } = useTranslation();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
    >
      <div className="glass-card rounded-2xl overflow-hidden group gradient-border-hover transition-all duration-500 hover:-translate-y-1 h-full flex flex-col">
        <div
          className="aspect-video overflow-hidden cursor-pointer relative"
          onClick={onOpen}
        >
          <img
            src={work.cover}
            alt={work.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute top-3 left-3">
            <StatusBadge status={work.status} />
          </div>
        </div>
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex items-start justify-between gap-2 mb-2">
            <span className="text-xs font-semibold text-secondary bg-secondary/[0.08] px-2.5 py-1 rounded-full tracking-wide">
              {t.works.categories[work.category] ?? work.category}
            </span>
            <button
              onClick={onRemove}
              className="p-1.5 text-textMuted hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all hover:bg-red-400/[0.08] rounded-lg"
              aria-label={t.common.delete}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
          <h3
            className="font-semibold text-textPrimary text-lg cursor-pointer hover:text-primary transition-colors duration-300 tracking-tight mb-2"
            onClick={onOpen}
          >
            {work.title}
          </h3>
          <p className="text-textSecondary text-sm line-clamp-2 mb-4 flex-1 leading-relaxed">
            {work.description}
          </p>
          <div className="flex flex-wrap gap-1.5 mb-4">
            {work.techStack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="text-xs bg-primary/[0.06] text-primary px-2.5 py-1 rounded-lg border border-primary/[0.08]"
              >
                {tech}
              </span>
            ))}
            {work.techStack.length > 3 && (
              <span className="text-xs text-textMuted px-2 py-1">
                +{work.techStack.length - 3}
              </span>
            )}
          </div>
          <div className="flex items-center justify-between pt-4 border-t border-white/[0.04] text-xs text-textMuted">
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-3 h-3" />
              {formatText(t.works.participatedCount, {
                count: work.members.length,
              })}
            </span>
            <span>{work.date}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function WorksPage() {
  const { works, removeWork } = useStore();
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState("全部");
  const [selectedWork, setSelectedWork] = useState<Work | null>(null);

  const sorted = useMemo(() => sortWorksByPriority(works), [works]);

  const flagship = useMemo(() => {
    const top = sorted.find((w) => w.tier === "flagship");
    if (!top) return null;
    if (activeCategory !== "全部" && top.category !== activeCategory) return null;
    return top;
  }, [sorted, activeCategory]);

  const gridWorks = useMemo(() => {
    const filtered =
      activeCategory === "全部"
        ? sorted
        : sorted.filter((w) => w.category === activeCategory);
    // 旗舰已在上方展示时，网格里不再重复
    if (flagship) {
      return filtered.filter((w) => w.id !== flagship.id);
    }
    return filtered;
  }, [sorted, activeCategory, flagship]);

  return (
    <div className="min-h-screen">
      <SEO
        title={t.seo.works.title}
        description={t.seo.works.description}
        keywords={t.seo.works.keywords}
        canonical="/works"
      />
      <section className="pt-28 md:pt-36 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/[0.06] text-secondary text-sm font-medium mb-6 border border-secondary/[0.1]">
              <Layers className="w-4 h-4" />
              {t.works.badge}
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-textPrimary mb-4 tracking-tight">
              {t.works.title}{" "}
              <span className="gradient-text-static">{t.works.titleHighlight}</span>
            </h1>
            <p className="text-textSecondary max-w-xl mx-auto text-balance">
              {t.works.subtitle}
            </p>
          </AnimatedSection>

          {flagship && (
            <FlagshipCard
              work={flagship}
              onOpen={() => setSelectedWork(flagship)}
            />
          )}

          <AnimatedSection className="flex flex-wrap justify-center gap-2.5 mb-10">
            {WORK_CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/15"
                    : "bg-white/[0.03] border border-white/[0.05] text-textSecondary hover:bg-white/[0.06] hover:text-textPrimary"
                }`}
              >
                {t.works.categories[category] ?? category}
              </button>
            ))}
          </AnimatedSection>

          {gridWorks.length > 0 && (
            <AnimatedSection className="flex items-center gap-2 mb-6">
              <h2 className="text-sm font-semibold tracking-wider uppercase text-textMuted">
                {activeCategory === "全部"
                  ? t.works.moreLabel
                  : t.works.categories[activeCategory] ?? activeCategory}
              </h2>
            </AnimatedSection>
          )}

          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {gridWorks.map((work, index) => (
                <WorkCard
                  key={work.id}
                  work={work}
                  index={index}
                  onOpen={() => setSelectedWork(work)}
                  onRemove={() => removeWork(work.id)}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {sorted.length === 0 && (
            <AnimatedSection className="text-center py-24">
              <Layers className="w-16 h-16 text-textMuted mx-auto mb-4 opacity-40" />
              <p className="text-textSecondary">{t.works.empty}</p>
            </AnimatedSection>
          )}

          {sorted.length > 0 && !flagship && gridWorks.length === 0 && (
            <AnimatedSection className="text-center py-24">
              <Layers className="w-16 h-16 text-textMuted mx-auto mb-4 opacity-40" />
              <p className="text-textSecondary">{t.works.emptyCategory}</p>
            </AnimatedSection>
          )}
        </div>
      </section>

      <AnimatePresence>
        {selectedWork && (
          <WorkDetailModal
            work={selectedWork}
            onClose={() => setSelectedWork(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
