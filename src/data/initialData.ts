import { zh } from "../i18n/locales/zh";
import { BRAND } from "./brand";

export interface TeamMember {
  id: string;
  /** URL 友好标识，如 jason、lyn */
  slug: string;
  name: string;
  role: string;
  avatar: string;
  bio: string;
  skills: string[];
  social: {
    github?: string;
    weibo?: string;
    email?: string;
    website?: string;
  };
  joinDate: string;
}

/** 展示优先级：flagship 第一序列置顶，core 专业作品，explore 探索/轻量 */
export type WorkTier = "flagship" | "core" | "explore";

/** 作品状态 */
export type WorkStatus = "live" | "demo" | "wip";

export interface Work {
  id: string;
  title: string;
  /** 分类键：专业工具 / Web / App / Demo */
  category: string;
  tier: WorkTier;
  /** 同 tier 内排序，越小越靠前 */
  order: number;
  cover: string;
  description: string;
  techStack: string[];
  /** 参与成员的 TeamMember.id */
  memberIds: string[];
  personal?: boolean;
  link: string;
  status: WorkStatus;
  date: string;
}

/** @deprecated 已合并进 Work；保留类型以免旧 persist 数据报错 */
export interface Project {
  id: string;
  title: string;
  cover: string;
  description: string;
  techStack: string[];
  members: string[];
  link: string;
  date: string;
}

export interface MediaItem {
  id: string;
  type: "photo" | "video";
  url: string;
  thumbnail: string;
  title: string;
  date: string;
}

export const WORK_CATEGORIES = ["全部", "专业工具", "Web", "App", "Demo"] as const;

export const TIER_ORDER: Record<WorkTier, number> = {
  flagship: 0,
  core: 1,
  explore: 2,
};

export function sortWorksByPriority(works: Work[]): Work[] {
  return [...works].sort((a, b) => {
    const byTier = TIER_ORDER[a.tier] - TIER_ORDER[b.tier];
    if (byTier !== 0) return byTier;
    return a.order - b.order;
  });
}

/** 从姓名生成 slug，优先取括号内英文名 */
export function slugifyMemberName(name: string): string {
  const paren = name.match(/\(([^)]+)\)/);
  const base = paren?.[1] ?? name;
  const slug = base
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || "member";
}

export function getMemberBySlug(
  members: TeamMember[],
  slug: string
): TeamMember | undefined {
  return members.find((m) => m.slug === slug);
}

export function getWorkBySlug(works: Work[], slug: string): Work | undefined {
  return works.find((w) => w.id === slug);
}

export function getWorksForMember(works: Work[], memberId: string): Work[] {
  return sortWorksByPriority(
    works.filter((w) => w.memberIds.includes(memberId))
  );
}

export const initialTeamMembers: TeamMember[] = [
  {
    id: "1",
    slug: "jason",
    name: "邓茂(Jason)",
    role: "队长 · Originator",
    avatar: "",
    bio: "团队发起人与战略规划者。关注 AI 如何改变产品开发方式，擅长将想法拆解为可执行路径，推动团队从概念到落地。",
    skills: ["战略规划", "AI 工作流", "架构设计", "金融分析"],
    social: {
      github: "https://github.com",
      email: "15196771992@139.com",
    },
    joinDate: "2026-05-27",
  },
  {
    id: "2",
    slug: "benett",
    name: "冯郭彬(Benett)",
    role: "技术负责人",
    avatar: "",
    bio: "全栈工程师，专注 AI Agent 辅助下的高效编码与产品交付。熟练运用 Harness、Skills、Memory 等体系提升开发效率。",
    skills: ["AI Agent", "Harness", "React", "TypeScript", "全栈落地"],
    social: {
      github: "https://github.com",
      email: "15196771992@139.com",
    },
    joinDate: "2026-05-27",
  },
  {
    id: "3",
    slug: "lyn",
    name: "杨霖(Lyn)",
    role: "视觉设计师",
    avatar: "",
    bio: "擅长将抽象概念转化为清晰、干净的视觉语言。关注设计与开发的协作效率，配合 AI 工具加速设计迭代。",
    skills: ["UI/UX", "视觉设计", "品牌视觉", "动效设计"],
    social: {
      email: "15196771992@139.com",
    },
    joinDate: "2026-05-27",
  },
  {
    id: "4",
    slug: "heinz",
    name: "Heinz",
    role: "Counselor",
    avatar: "",
    bio: "产品顾问，帮助团队把「能做」变成「值得做」。数据驱动的产品思维，为项目提供方向建议与复盘支持。",
    skills: ["产品规划", "用户研究", "数据分析"],
    social: {
      github: "https://github.com",
      email: "15196771992@139.com",
    },
    joinDate: "2026-05-27",
  },
  {
    id: "5",
    slug: "alex",
    name: "郁嘉欣(Alex)",
    role: "嵌入式软件工程师",
    avatar: "",
    bio: "嵌入式软件工程师，在 AI 落地方面有扎实心得。擅长把日常工作拆成可复用步骤，用 AI 把重复劳动转化为自动化流程。",
    skills: ["嵌入式", "AI 自动化", "工作流", "软件工程"],
    social: {},
    joinDate: "2026-08-18",
  },
];

export const creatorLab: Work = {
  id: "creator-lab",
  ...zh.works.creatorLab,
  category: "Web",
  tier: "core",
  order: 0,
  cover: "/creator-lab.svg",
  techStack: ["Vue 3", "TypeScript", "SVG", "Cloudflare Workers"],
  memberIds: [],
  personal: true,
  link: BRAND.creatorLabUrl,
  status: "demo",
  date: "2026-12-14",
};

export const initialWorks: Work[] = [
  {
    id: "harness-studio",
    title: "Harness Studio",
    category: "专业工具",
    tier: "flagship",
    order: 0,
    cover: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=1200&h=675&fit=crop",
    description:
      "Jason 独立打造的旗舰作品：面向 AI 编程的 Harness 工作流与 Skills 编排空间。把 Agent、规则与交付流程收成可复用的专业工具链。",
    techStack: ["React", "TypeScript", "AI Agent", "Harness", "Cloudflare"],
    memberIds: ["1"],
    link: BRAND.harnessStudioUrl,
    status: "live",
    date: "2026-06-01",
  },
  creatorLab,
  {
    id: "court-see",
    title: "球场见 · 篮球萌新战术学习平台",
    category: "Demo",
    tier: "explore",
    order: 1,
    cover: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&h=600&fit=crop",
    description:
      "面向篮球萌新的战术学习轻站，纯 HTML 快速落地。演示「想法 → 可玩 Demo」的 AI 辅助交付节奏。",
    techStack: ["HTML", "CSS", "JavaScript"],
    memberIds: ["3"],
    link: "",
    status: "demo",
    date: "2026-05-01",
  },
  {
    id: "prism-fitness",
    title: "Prism Fitness",
    category: "App",
    tier: "core",
    order: 1,
    cover: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=600&fit=crop",
    description:
      "Jason 基于 Harness Studio 工作流协助开发的健身向手机应用。围绕训练计划与习惯养成，探索 AI 辅助下的移动端产品迭代。",
    techStack: ["React Native", "TypeScript", "AI", "Harness"],
    memberIds: ["1"],
    link: "",
    status: "wip",
    date: "2026-06-15",
  },
  {
    id: "ai-anime-companion",
    title: "AI 动漫陪伴",
    category: "Web",
    tier: "core",
    order: 2,
    cover: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
    description:
      "AI 动漫陪伴主题网站，围绕虚拟角色互动与陪伴体验展开。Web 端交互与角色叙事并重。",
    techStack: ["React", "TypeScript", "Vite"],
    memberIds: ["2"],
    link: "",
    status: "wip",
    date: "2026-07-01",
  },
];

/** 已并入作品页，保持空数组以兼容旧 persist 字段 */
export const initialProjects: Project[] = [];

export const initialMedia: MediaItem[] = [
  {
    id: "1",
    type: "photo",
    url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=800&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop",
    title: "团队协作",
    date: "2024-01-20",
  },
  {
    id: "2",
    type: "photo",
    url: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&h=800&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&h=300&fit=crop",
    title: "创意工作坊",
    date: "2024-02-10",
  },
  {
    id: "3",
    type: "photo",
    url: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=800&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop",
    title: "项目讨论",
    date: "2024-02-25",
  },
  {
    id: "4",
    type: "photo",
    url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&h=800&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&h=300&fit=crop",
    title: "办公环境",
    date: "2024-03-05",
  },
  {
    id: "5",
    type: "photo",
    url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&h=800&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&h=300&fit=crop",
    title: "团队建设",
    date: "2024-03-15",
  },
  {
    id: "6",
    type: "video",
    url: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumbnail: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=400&h=300&fit=crop",
    title: "团队介绍视频",
    date: "2024-03-01",
  },
];
