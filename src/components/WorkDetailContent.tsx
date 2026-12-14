import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, Users, ExternalLink } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import type { TeamMember, Work, WorkStatus } from "@/data/initialData";
import { MemberAvatar } from "@/components/MemberAvatar";

export function WorkStatusBadge({ status }: { status: WorkStatus }) {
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

interface WorkDetailContentProps {
  work: Work;
  teamMembers: TeamMember[];
  coverLayoutId?: string;
  variant?: "page" | "compact";
}

export function WorkDetailContent({
  work,
  teamMembers,
  coverLayoutId,
  variant = "page",
}: WorkDetailContentProps) {
  const { t } = useTranslation();
  const participants = work.memberIds
    .map((id) => teamMembers.find((m) => m.id === id))
    .filter((m): m is TeamMember => Boolean(m));

  const cover = coverLayoutId ? (
    <motion.div
      layoutId={coverLayoutId}
      className={`relative overflow-hidden ${
        variant === "page"
          ? "aspect-[21/9] md:aspect-[2.4/1] rounded-2xl mb-10"
          : "aspect-video rounded-t-2xl"
      }`}
    >
      <img
        src={work.cover}
        alt={work.title}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
      <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 flex flex-wrap gap-2">
        <span className="px-3 py-1 bg-secondary/90 text-white text-xs font-semibold rounded-lg">
          {t.works.categories[work.category] ?? work.category}
        </span>
        <WorkStatusBadge status={work.status} />
      </div>
    </motion.div>
  ) : (
    <div
      className={`relative overflow-hidden ${
        variant === "page"
          ? "aspect-[21/9] md:aspect-[2.4/1] rounded-2xl mb-10"
          : "aspect-video rounded-t-2xl"
      }`}
    >
      <img
        src={work.cover}
        alt={work.title}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
      <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 flex flex-wrap gap-2">
        <span className="px-3 py-1 bg-secondary/90 text-white text-xs font-semibold rounded-lg">
          {t.works.categories[work.category] ?? work.category}
        </span>
        <WorkStatusBadge status={work.status} />
      </div>
    </div>
  );

  return (
    <div>
      {cover}

      <div className={variant === "page" ? "max-w-4xl" : ""}>
        {work.tier === "flagship" && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 mb-4 text-xs font-semibold tracking-wide uppercase rounded-lg bg-accent/[0.12] text-accent border border-accent/[0.2]">
            <Sparkles className="w-3.5 h-3.5" />
            {t.works.tiers.flagship}
          </span>
        )}

        <h1
          className={`font-display font-bold text-textPrimary tracking-tight mb-4 ${
            variant === "page" ? "text-3xl md:text-4xl" : "text-2xl"
          }`}
        >
          {work.title}
        </h1>

        <p className="text-textSecondary leading-relaxed mb-8 text-base md:text-lg">
          {work.description}
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <div className="glass-card rounded-2xl p-6">
            <h2 className="text-sm font-semibold text-textPrimary mb-4 uppercase tracking-wider opacity-70">
              {t.works.techStack}
            </h2>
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

          <div className="glass-card rounded-2xl p-6">
            <h2 className="text-sm font-semibold text-textPrimary mb-4 uppercase tracking-wider opacity-70 flex items-center gap-2">
              <Users className="w-4 h-4" />
              {work.personal ? t.works.personal : t.works.members}
            </h2>
            <div className="flex flex-col gap-3">
              {participants.length > 0 ? (
                participants.map((member) => (
                  <Link
                    key={member.id}
                    to={`/team/${member.slug}`}
                    className="flex items-center gap-3 p-2 -mx-2 rounded-xl hover:bg-white/[0.04] transition-colors group"
                  >
                    <MemberAvatar member={member} size="sm" />
                    <div>
                      <p className="text-sm font-medium text-textPrimary group-hover:text-primary transition-colors">
                        {member.name}
                      </p>
                      <p className="text-xs text-textMuted">{member.role}</p>
                    </div>
                  </Link>
                ))
              ) : (
                <p className="text-sm text-textMuted">{work.personal ? work.date : t.common.noData}</p>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-6">
          {(!work.personal || participants.length > 0) && (
            <span className="text-sm text-textMuted">{work.date}</span>
          )}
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
    </div>
  );
}
