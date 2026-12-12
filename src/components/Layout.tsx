import { useLayoutEffect, ReactNode } from "react";
import { useNavigationType, useLocation } from "react-router-dom";
import { LayoutGroup, motion } from "framer-motion";
import { PrismField } from "./PrismField";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { LocaleSync } from "@/hooks/useTranslation";

interface LayoutProps {
  children: ReactNode;
}

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
};

export function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const navigation = useNavigationType();
  useLayoutEffect(() => {
    if (navigation !== "POP" && !location.hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [location, navigation]);

  return (
    <LayoutGroup>
      <div className="min-h-screen bg-background text-textPrimary">
        <LocaleSync />
        <PrismField />
        <Navbar />
        <motion.main
          key={location.pathname}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="pt-16 md:pt-20"
        >
          {children}
        </motion.main>
        <Footer />
      </div>
    </LayoutGroup>
  );
}
