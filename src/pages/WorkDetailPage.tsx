import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { WorkDetailContent } from "@/components/WorkDetailContent";
import { SEO } from "@/components/SEO";
import { useLocalizedWorks } from "@/hooks/useLocalizedWorks";
import { useStore } from "@/store/useStore";
import { getWorkBySlug } from "@/data/initialData";
import { formatText } from "@/i18n";
import { useTranslation } from "@/hooks/useTranslation";

export function WorkDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { teamMembers } = useStore();
  const works = useLocalizedWorks();
  const { t } = useTranslation();

  const work = slug ? getWorkBySlug(works, slug) : undefined;

  if (!work) {
    return (
      <div className="min-h-screen pt-28 md:pt-36 pb-16">
        <SEO
          title={t.seo.workNotFound.title}
          description={t.seo.workNotFound.description}
          canonical="/works"
        />
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h1 className="font-display text-2xl font-bold text-textPrimary mb-4">
            {t.works.notFound}
          </h1>
          <Link
            to="/works"
            className="inline-flex items-center gap-2 text-primary hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            {t.works.backToWorks}
          </Link>
        </div>
      </div>
    );
  }

  const seoTitle = formatText(t.seo.workDetail.title, { title: work.title });
  const seoDescription = work.description.slice(0, 160);

  return (
    <div className="min-h-screen">
      <SEO
        title={seoTitle}
        description={seoDescription}
        keywords={formatText(t.seo.workDetail.keywords, { title: work.title })}
        canonical={`/works/${work.id}`}
        ogImage={work.cover}
      />

      <section className="pt-28 md:pt-36 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <Link
              to="/works"
              className="inline-flex items-center gap-2 text-textSecondary hover:text-primary text-sm font-medium mb-10 transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
              {t.works.backToWorks}
            </Link>
          </AnimatedSection>

          <AnimatedSection>
            <WorkDetailContent
              work={work}
              teamMembers={teamMembers}
              coverLayoutId={`work-cover-${work.id}`}
              variant="page"
            />
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
