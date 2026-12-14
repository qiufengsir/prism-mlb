import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Github,
  Mail,
  Globe,
  Sparkles,
  FolderGit2,
} from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { MemberAvatar } from "@/components/MemberAvatar";
import { SEO } from "@/components/SEO";
import { WorkMiniCard } from "@/components/WorkMiniCard";
import { useLocalizedWorks } from "@/hooks/useLocalizedWorks";
import { useStore } from "@/store/useStore";
import { getMemberBySlug, getWorksForMember } from "@/data/initialData";
import { getMemberLocale, formatText } from "@/i18n";
import { useTranslation } from "@/hooks/useTranslation";

export function MemberProfilePage() {
  const { slug } = useParams<{ slug: string }>();
  const { teamMembers } = useStore();
  const works = useLocalizedWorks();
  const { locale, t } = useTranslation();

  const member = slug ? getMemberBySlug(teamMembers, slug) : undefined;

  if (!member) {
    return (
      <div className="min-h-screen pt-28 md:pt-36 pb-16">
        <SEO
          title={t.seo.memberNotFound.title}
          description={t.seo.memberNotFound.description}
          canonical="/team"
        />
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h1 className="font-display text-2xl font-bold text-textPrimary mb-4">
            {t.team.notFound}
          </h1>
          <Link
            to="/team"
            className="inline-flex items-center gap-2 text-primary hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            {t.team.backToTeam}
          </Link>
        </div>
      </div>
    );
  }

  const localized = getMemberLocale(locale, member.id);
  const role = localized?.role ?? member.role;
  const bio = localized?.bio ?? member.bio;
  const skills = localized?.skills ?? member.skills;
  const memberWorks = getWorksForMember(works, member.id);

  const seoTitle = formatText(t.seo.memberProfile.title, { name: member.name });
  const seoDescription = formatText(t.seo.memberProfile.description, {
    role,
    bio: bio.slice(0, 120),
  });

  return (
    <div className="min-h-screen">
      <SEO
        title={seoTitle}
        description={seoDescription}
        keywords={formatText(t.seo.memberProfile.keywords, { name: member.name })}
        canonical={`/team/${member.slug}`}
        ogImage={member.avatar || undefined}
      />

      <section className="pt-28 md:pt-36 pb-16 relative overflow-hidden">
        <div
          className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-20 pointer-events-none blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(99,102,241,0.35) 0%, transparent 70%)",
          }}
        />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <Link
              to="/team"
              className="inline-flex items-center gap-2 text-textSecondary hover:text-primary text-sm font-medium mb-10 transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
              {t.team.backToTeam}
            </Link>
          </AnimatedSection>

          <AnimatedSection className="mb-12">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
              <div className="relative flex-shrink-0">
                <MemberAvatar
                  member={member}
                  size="xl"
                  layoutId={`member-avatar-${member.id}`}
                />
                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center ring-4 ring-background">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
              </div>

              <div className="flex-1 text-center md:text-left">
                <h1 className="font-display text-3xl md:text-4xl font-bold text-textPrimary mb-2 tracking-tight">
                  {member.name}
                </h1>
                <p className="text-primary text-base font-medium mb-6 inline-block px-4 py-1.5 rounded-full bg-primary/[0.08] border border-primary/[0.12]">
                  {role}
                </p>
                <p className="text-textSecondary leading-relaxed text-base md:text-lg max-w-2xl">
                  {bio}
                </p>
              </div>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-5 mb-14">
            <AnimatedSection delay={0.05} className="glass-card rounded-2xl p-6">
              <h2 className="text-sm font-semibold text-textPrimary mb-4 uppercase tracking-wider opacity-70">
                {t.team.skills}
              </h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-sm bg-white/[0.04] border border-white/[0.06] text-textSecondary px-3 py-1.5 rounded-lg"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1} className="glass-card rounded-2xl p-6">
              <h2 className="text-sm font-semibold text-textPrimary mb-4 uppercase tracking-wider opacity-70">
                {t.team.contactLinks}
              </h2>
              <div className="flex flex-wrap gap-3">
                {member.social.github && (
                  <a
                    href={member.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-textSecondary hover:text-primary transition-colors text-sm bg-white/[0.03] px-3 py-2 rounded-lg border border-white/[0.06]"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                )}
                {member.social.email && (
                  <a
                    href={`mailto:${member.social.email}`}
                    className="flex items-center gap-2 text-textSecondary hover:text-primary transition-colors text-sm bg-white/[0.03] px-3 py-2 rounded-lg border border-white/[0.06]"
                  >
                    <Mail className="w-4 h-4" />
                    {t.team.email}
                  </a>
                )}
                {member.social.website && (
                  <a
                    href={member.social.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-textSecondary hover:text-primary transition-colors text-sm bg-white/[0.03] px-3 py-2 rounded-lg border border-white/[0.06]"
                  >
                    <Globe className="w-4 h-4" />
                    {t.team.website}
                  </a>
                )}
              </div>
              <p className="text-textMuted text-xs mt-5">
                {t.team.joinDate}：{member.joinDate}
              </p>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={0.15}>
            <div className="flex items-center gap-2 mb-6">
              <FolderGit2 className="w-5 h-5 text-secondary" />
              <h2 className="font-display text-xl font-bold text-textPrimary">
                {formatText(t.team.worksBy, { name: member.name.split("(")[0] })}
              </h2>
            </div>

            {memberWorks.length > 0 ? (
              <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-thin">
                {memberWorks.map((work) => (
                  <WorkMiniCard key={work.id} work={work} />
                ))}
              </div>
            ) : (
              <div className="glass-card rounded-2xl p-10 text-center">
                <p className="text-textSecondary">{t.team.noWorks}</p>
              </div>
            )}
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
