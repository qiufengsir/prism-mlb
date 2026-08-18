import { Link } from "react-router-dom";
import { useTranslation } from "@/hooks/useTranslation";
import type { Work } from "@/data/initialData";
import { WorkStatusBadge } from "@/components/WorkDetailContent";

interface WorkMiniCardProps {
  work: Work;
}

export function WorkMiniCard({ work }: WorkMiniCardProps) {
  const { t } = useTranslation();

  return (
    <Link
      to={`/works/${work.id}`}
      className="group flex-shrink-0 w-[280px] sm:w-[300px] snap-start"
    >
      <div className="glass-card rounded-2xl overflow-hidden gradient-border-hover transition-all duration-500 hover:-translate-y-1 h-full">
        <div className="aspect-video overflow-hidden relative">
          <img
            src={work.cover}
            alt={work.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute top-3 left-3">
            <WorkStatusBadge status={work.status} />
          </div>
        </div>
        <div className="p-4">
          <span className="text-xs font-semibold text-secondary bg-secondary/[0.08] px-2.5 py-1 rounded-full">
            {t.works.categories[work.category] ?? work.category}
          </span>
          <h3 className="font-semibold text-textPrimary mt-2 group-hover:text-primary transition-colors line-clamp-1">
            {work.title}
          </h3>
          <p className="text-textSecondary text-sm mt-1 line-clamp-2 leading-relaxed">
            {work.description}
          </p>
        </div>
      </div>
    </Link>
  );
}
