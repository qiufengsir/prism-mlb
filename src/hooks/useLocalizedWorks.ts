import { useMemo } from "react";
import { creatorLab } from "@/data/initialData";
import { useTranslation } from "@/hooks/useTranslation";
import { useStore } from "@/store/useStore";

export function useLocalizedWorks() {
  const works = useStore((state) => state.works);
  const { t } = useTranslation();

  // Keep the current deployment URL and locale independent of saved browser data.
  return useMemo(
    () => works.map((work) =>
      work.id === creatorLab.id ? { ...creatorLab, ...t.works.creatorLab } : work
    ),
    [works, t]
  );
}
