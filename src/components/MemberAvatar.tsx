import { motion } from "framer-motion";
import { User } from "lucide-react";
import type { TeamMember } from "@/data/initialData";

interface MemberAvatarProps {
  member: TeamMember;
  size?: "sm" | "md" | "lg" | "xl";
  layoutId?: string;
  className?: string;
}

const sizeClasses = {
  sm: "w-12 h-12 rounded-xl",
  md: "w-20 h-20 rounded-2xl",
  lg: "w-28 h-28 rounded-2xl",
  xl: "w-36 h-36 md:w-44 md:h-44 rounded-3xl",
};

export function memberAvatarUrl(member: TeamMember): string {
  if (member.avatar) return member.avatar;
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=6366F1&color=fff&size=256`;
}

export function MemberAvatar({
  member,
  size = "md",
  layoutId,
  className = "",
}: MemberAvatarProps) {
  const sizeClass = sizeClasses[size];
  const src = memberAvatarUrl(member);

  const inner = member.avatar ? (
    <img src={src} alt={member.name} className="w-full h-full object-cover" />
  ) : (
    <div className="w-full h-full bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center">
      <User
        className={
          size === "xl"
            ? "w-16 h-16 text-white/40"
            : size === "lg"
              ? "w-10 h-10 text-white/40"
              : "w-8 h-8 text-white/40"
        }
      />
    </div>
  );

  if (layoutId) {
    return (
      <motion.div
        layoutId={layoutId}
        className={`${sizeClass} overflow-hidden ring-2 ring-white/[0.08] relative ${className}`}
      >
        {inner}
      </motion.div>
    );
  }

  return (
    <div
      className={`${sizeClass} overflow-hidden ring-2 ring-white/[0.08] relative ${className}`}
    >
      {inner}
    </div>
  );
}
