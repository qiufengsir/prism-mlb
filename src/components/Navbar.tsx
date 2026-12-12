import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BRAND } from "@/data/brand";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useTranslation } from "@/hooks/useTranslation";

const navPaths = [
  { path: "/", key: "home" },
  { path: "/team", key: "team" },
  { path: "/works", key: "works" },
  { path: "/media", key: "media" },
  { path: "/about", key: "about" },
] as const;

export function Wordmark() {
  return (
    <Link to="/" className="inline-flex items-center gap-2 sm:gap-2.5 w-fit text-textPrimary">
      <svg
        aria-hidden="true"
        viewBox="0 0 40 38"
        className="w-7 sm:w-9 drop-shadow-[0_0_9px_#9270ff55]"
        strokeLinejoin="round"
        strokeWidth="1.8"
      >
        <path d="M2 32 20 2l18 30Z" stroke="#c4b5fd" fill="#9d82ff18" />
        <path d="M20 2 13 25 2 32" stroke="#f3edff" fill="#e4dbff55" />
        <path d="M13 25 20 2l8 23Z" stroke="#b79bff" fill="#a27aff22" />
        <path d="M2 32 13 25h15l10 7Z" stroke="#9171ff" fill="#7a49fc55" />
      </svg>
      <span className="font-display font-semibold text-base sm:text-xl tracking-[-0.035em]">
        {BRAND.name}
      </span>
    </Link>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const location = useLocation();
  const { t, locale } = useTranslation();

  useEffect(() => setOpen(false), [location]);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    const closeOutside = (event: Event) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open]);

  const links = navPaths.map(({ path, key }) => (
    <NavLink
      key={key}
      to={path}
      className={({ isActive }) =>
        `relative py-3 text-sm font-medium transition-colors hover:text-textPrimary ${
          isActive
            ? "text-textPrimary after:absolute after:left-1/2 after:-translate-x-1/2 after:bottom-1 after:w-4 after:h-0.5 after:rounded-full after:bg-violet-300 after:shadow-[0_0_10px_#a78bfa]"
            : "text-textSecondary"
        }`
      }
    >
      {t.nav[key]}
    </NavLink>
  ));

  const harness = (
    <a
      href={BRAND.harnessStudioUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => setOpen(false)}
      className="inline-flex items-center gap-2 px-4 h-9 rounded-full border border-violet-300/30 bg-violet-300/[0.04] hover:bg-violet-300/10 hover:border-violet-300/60 transition-colors text-[13px] font-medium text-textPrimary"
    >
      {t.nav.harness}
      <ArrowUpRight size={15} className="text-violet-300" />
    </a>
  );

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 bg-background/80 border-b border-white/[0.07] backdrop-blur-xl"
      ref={header}
    >
      <div className="max-w-[1440px] mx-auto px-[6vw] flex justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] items-center h-16 md:h-20">
        <Wordmark />
        <nav className="hidden lg:flex items-center gap-6 xl:gap-9">{links}</nav>
        <div className="flex items-center justify-self-end gap-2 sm:gap-5">
          <LanguageSwitcher />
          <div className="hidden sm:block">{harness}</div>
          <button
            ref={trigger}
            type="button"
            onClick={() => setOpen(!open)}
            className="lg:hidden grid place-items-center h-11 w-11 -mr-3"
            aria-label={locale === "zh" ? "导航菜单" : "Navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-nav"
        className={`${open ? "flex" : "hidden"} lg:hidden flex-col items-center gap-1 bg-background border-t border-white/10 py-5 max-h-[75dvh] overflow-y-auto`}
      >
        {links}
        <div className="mt-4 sm:hidden">{harness}</div>
      </nav>
    </header>
  );
}
