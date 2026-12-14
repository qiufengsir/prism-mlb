import { Link } from "react-router-dom";
import {
  ArrowRight, ArrowUpRight, Users, Layers, Box, Images,
  Bot, Workflow, Brain, Rocket,
} from "lucide-react";
import { SEO } from "@/components/SEO";
import { useLocalizedWorks } from "@/hooks/useLocalizedWorks";
import { useStore } from "@/store/useStore";
import { useTranslation } from "@/hooks/useTranslation";
import { sortWorksByPriority } from "@/data/initialData";
import "./home.css";

const capabilityIcons = [Bot, Workflow, Brain, Rocket];

export function HomePage() {
  const { t, locale } = useTranslation();
  const { media, teamMembers } = useStore();
  const works = useLocalizedWorks();
  const featured = sortWorksByPriority(works).slice(0, 4);
  const stats = [
    { icon: Users, count: teamMembers.length, label: t.home.statsTeam, path: "/team" },
    { icon: Layers, count: works.length, label: t.home.statsWorks, path: "/works" },
    { icon: Box, count: works.filter(w => ["flagship", "core"].includes(w.tier)).length, label: t.home.statsProjects, path: "/works" },
    { icon: Images, count: media.length, label: t.home.statsMedia, path: "/media" },
  ];

  return (
    <div className="prism-home" lang={locale}>
      <SEO {...t.seo.home} />
      <section className="prism-hero">
        <img className="prism-art" src="/prism.webp" alt="" width="1536" height="1024" />
        <div className="prism-copy">
          <div className="prism-label">{t.brand.subtitle}</div>
          <h1>{t.home.headline[0]}<br /><span>{t.home.headline[1]}</span></h1>
          <p>{t.home.intro}</p>
          <div className="prism-actions">
            <Link to="/works">{t.home.ctaWorks}<ArrowRight size={18} /></Link>
            <Link to="/team">{t.home.ctaTeam}<ArrowUpRight size={17} /></Link>
          </div>
        </div>
      </section>

      <div className="prism-stats">
        {stats.map(({ icon: Icon, count, label, path }) => (
          <Link key={label} to={path}>
            <Icon strokeWidth={1.4} aria-hidden />
            <div><strong>{String(count).padStart(2, "0")}</strong><span>{label}</span></div>
          </Link>
        ))}
      </div>

      <section className="prism-section">
        <div className="flex items-center justify-between mb-8">
          <h2>{t.home.featuredWorks}</h2>
          <Link to="/works" className="flex items-center gap-3 text-sm text-violet-200">{t.common.viewAll}<ArrowRight size={16} /></Link>
        </div>
        {featured.length === 0 && <p>{t.common.noData}</p>}
        {featured.map((work, i) => (
          <Link to={`/works/${work.id}`} className="prism-work" key={work.id}>
            <span className="font-mono text-primary">0{i+1}</span>
            <div>
              <h3>{work.title}</h3>
              <p className="line-clamp-2">{work.description}</p>
            </div>
            <span className="hidden md:block text-sm text-textSecondary">{t.works.categories[work.category]}</span>
            <ArrowUpRight />
          </Link>
        ))}
      </section>

      <section className="prism-section pb-24">
        <h2>{t.home.capabilitiesTitle} {t.home.capabilitiesTitleHighlight}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-9">
          {t.capabilities.map(({ title, description }, i) => {
            const Icon = capabilityIcons[i];
            return (
              <article key={title}>
                <Icon size={28} strokeWidth={1.4} className="text-violet-300 mb-8" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
