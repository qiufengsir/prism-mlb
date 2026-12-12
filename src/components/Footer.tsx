import { Link } from "react-router-dom";
import { Github, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { BRAND } from "@/data/brand";
import { useTranslation } from "@/hooks/useTranslation";
import { Wordmark } from "./Navbar";

const footerPaths = ["team", "works", "media", "about"] as const;
const email = "15196771992@139.com";

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="relative border-t border-white/10 bg-background text-textSecondary text-sm">
      <div className="max-w-[1440px] mx-auto px-[6vw] pt-14 md:pt-20 pb-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_auto]">
          <div>
            <Wordmark />
            <p className="mt-4 leading-relaxed max-w-sm">
              {t.brand.subtitle} · {t.brand.tagline}
            </p>
          </div>
          <div>
            <h3 className="font-medium text-textPrimary mb-5">{t.common.quickLinks}</h3>
            <div className="grid grid-cols-2 gap-4 max-w-xs">
              {footerPaths.map((path) => (
                <Link key={path} to={`/${path}`} className="hover:text-textPrimary transition-colors w-fit">
                  {t.nav[path]}
                </Link>
              ))}
              <a
                href={BRAND.harnessStudioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 flex items-center gap-1 hover:text-textPrimary transition-colors w-fit"
              >
                {t.nav.harness}
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
          <div>
            <h3 className="font-medium text-textPrimary mb-5">{t.common.contactUs}</h3>
            <div className="space-y-4">
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-2.5 hover:text-textPrimary transition-colors"
              >
                <Mail size={15} /> {email}
              </a>
              <a
                href="https://github.com/qiufengsir/prism-mlb"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-textPrimary transition-colors"
              >
                <Github size={15} /> GitHub
              </a>
              <div className="flex items-center gap-2.5">
                <MapPin size={15} /> {t.common.location}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-14 pt-7 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs">
          <p>&copy; {new Date().getFullYear()} {BRAND.name}. {t.common.rights}</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0 })}
            className="hover:text-textPrimary transition-colors"
          >
            {t.common.backToTop}
          </button>
        </div>
      </div>
    </footer>
  );
}
