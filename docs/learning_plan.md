# Dream of Youth 项目学习计划

> 本文档是 **从零基础到读懂全项目** 的分阶段自学路线。  
> 建议配合 [code-guide.md](./code-guide.md)（文件功能速查）和 [content-guide.md](./content-guide.md)（内容修改指南）一起使用。  
> 按阶段顺序学习，每完成一阶段勾选「阶段验收」后再进入下一阶段。

---

## 如何使用本计划

1. **按阶段 0 → 6 顺序学习**，不要跳阶段（阶段 1 可与阶段 0 并行）。
2. 每个阶段包含：**学习目标 → 必读文件 → 核心概念 → 小实验 → 验收标准**。
3. 建议节奏：每天 1–2 小时，约 **2–3 周** 完成；零基础可放慢至 4 周。
4. 实验请在本地运行 `npm run dev` 后于浏览器中验证。
5. 文末附 **12 天日程表** 与 **练习参考答案**，可自行对照。

### 进度追踪

| 阶段 | 主题 | 状态 |
|------|------|------|
| 0 | 网页与工具链 | ☐ |
| 1 | JavaScript / TypeScript / React 语法 | ☐ |
| 2 | 应用启动与路由 | ☐ |
| 3 | 数据层与状态管理 | ☐ |
| 4 | 页面与组件 | ☐ |
| 5 | 样式、动画与国际化 | ☐ |
| 6 | 构建与部署 | ☐ |

---

## 项目全景（先建立地图）

**Dream of Youth** 是一个团队展示网站（品牌：Panzerknacker / Prism 三棱镜），用于展示团队成员、作品集、项目案例和媒体内容。

**技术栈一览：**

| 技术 | 用途 |
|------|------|
| React 18 | 用组件构建用户界面 |
| TypeScript | 带类型检查的 JavaScript |
| Vite | 开发服务器与打包工具 |
| React Router | 页面路由（URL → 页面） |
| Zustand | 全局状态管理 + 本地持久化 |
| Tailwind CSS | 实用类样式 |
| Framer Motion | 动画效果 |
| react-helmet-async | SEO 元信息 |

**架构一句话：**  
`index.html` 提供空舞台 → `main.tsx` 启动 React → `App.tsx` 按 URL 选页面 → `Layout` 加导航/页脚 → 各 `Page` 从 `useStore` 读数据并展示。

```
index.html (#root)
    └── main.tsx
            └── App.tsx (BrowserRouter + Routes)
                    └── Layout.tsx (Navbar + 页面内容 + Footer)
                            └── pages/*.tsx (HomePage, TeamPage, ...)
                                    └── useStore / useTranslation
                                            └── data/initialData.ts
```

---

## 阶段 0：网页与工具链

**预计时间：** 1–2 天  
**前置要求：** 无

### 学习目标

- 理解浏览器、HTML、JavaScript 三者的关系
- 会使用 `npm` 安装依赖并启动开发服务器
- 知道 `package.json` 里各脚本的含义

### 必读文件

| 顺序 | 文件 | 关注点 |
|------|------|--------|
| 1 | `package.json` | `scripts`、`dependencies` |
| 2 | `index.html` | `#root` 容器、`<script>` 入口 |
| 3 | `README.md` | 项目模板说明（可选） |

### 核心概念

| 概念 | 说明 | 比喻 |
|------|------|------|
| 浏览器 | 运行并展示网页 | 观众所在的展厅 |
| HTML | 页面骨架 | 舞台框架 |
| JavaScript/TS | 页面逻辑 | 导演与演员 |
| Vite | 开发时编译与热更新 | 快速搭建工棚 |
| `#root` | React 挂载点 | 空舞台，等待内容填入 |
| `npm run dev` | 启动本地开发 | 打开工棚预览 |
| `npm run build` | 打包生产版本 | 正式装修后交付 |

### `package.json` 脚本速查

```bash
npm run dev          # 本地开发（默认 http://localhost:5173）
npm run build        # TypeScript 检查 + 生产打包
npm run preview      # 预览打包结果
npm run check        # 仅做类型检查
npm run lint         # 代码规范检查
npm run deploy:pages # 构建并部署到 Cloudflare
```

### 小实验

- [ ] **实验 0-1：** 在项目根目录执行 `npm install`，再执行 `npm run dev`，浏览器能打开首页。
- [ ] **实验 0-2：** 修改 `index.html` 第 7 行 `<title>` 文字，保存后刷新，观察浏览器标签页标题变化。
- [ ] **实验 0-3：** 打开浏览器开发者工具（F12），在 Elements 面板找到 `<div id="root">`，观察里面被 React 填充的内容。

### 阶段验收

- [ ] 能解释：`index.html` 里的 `#root` 和 `/src/main.tsx` 各自做什么
- [ ] 能独立运行 `npm run dev` 并访问网站
- [ ] 能说出 `dependencies` 与 `devDependencies` 的大致区别（运行时 vs 开发时）

---

## 阶段 1：JavaScript / TypeScript / React 语法基础

**预计时间：** 2–3 天  
**前置要求：** 阶段 0

### 学习目标

- 读懂项目中常见的 TS/JS 语法
- 理解 React 组件、JSX、Props、Hooks 的基本形态
- 打开任意 `.tsx` 文件能识别「导入 → 定义 → 返回 JSX」结构

### 必读文件（用真实代码学语法）

| 顺序 | 文件 | 学习重点 |
|------|------|----------|
| 1 | `src/lib/utils.ts` | 简单函数、`export` |
| 2 | `src/components/AnimatedSection.tsx` | 组件、Props、`interface` |
| 3 | `src/components/Empty.tsx` | 最小组件示例 |
| 4 | `src/hooks/useTranslation.ts` | 自定义 Hook、`useEffect` |

### 语法速查表（本项目高频）

| 符号/关键词 | 中文 | 说明 |
|------------|------|------|
| `import` / `from` | 导入 | 从其他文件引入模块 |
| `export` | 导出 | 让其他文件可以使用 |
| `const` | 常量 | 声明不可重新赋值的变量 |
| `function` / `=>` | 函数 | 可复用的代码块 |
| `interface` | 类型约定 | 规定对象有哪些字段 |
| `type` | 类型别名 | 给类型起名字 |
| `<Tag>...</Tag>` | JSX | 像 HTML 的 UI 描述 |
| `{expression}` | 插值 | 在 JSX 中嵌入变量或表达式 |
| `props` / `{ children }` | 组件参数 | 父组件传给子组件的数据 |
| `useState` | 局部状态 | 组件内部的「会变化的数据」 |
| `useEffect` | 副作用 | 渲染后执行的逻辑（如监听滚动） |
| `.map()` | 列表渲染 | 把数组每一项变成 UI |
| `?.` | 可选链 | 安全访问可能不存在的属性 |
| `??` | 空值合并 | 左侧为空时用右侧默认值 |
| `as const` | 常量断言 | 让 TypeScript 推断更严格的类型 |

### React 组件三段式（每个 `.tsx` 文件基本都遵循）

```tsx
// 1. 导入依赖
import { useState } from "react";

// 2. 定义组件（函数）
export function MyComponent({ title }: { title: string }) {
  const [count, setCount] = useState(0);

  // 3. 返回 JSX（UI 描述）
  return (
    <div>
      <h1>{title}</h1>
      <button onClick={() => setCount(count + 1)}>{count}</button>
    </div>
  );
}
```

### 小实验

- [ ] **实验 1-1：** 阅读 `AnimatedSection.tsx`，标出：`interface`、默认参数、`return` 的 JSX。
- [ ] **实验 1-2：** 在 `Empty.tsx`（或任意简单组件）里改一行文字，保存看浏览器热更新。
- [ ] **实验 1-3：** 在 `useTranslation.ts` 中找到 `useEffect`，理解它如何根据 `locale` 修改 `document.documentElement.lang`。

### 阶段验收

- [ ] 能解释 `import` 和 `export` 的关系
- [ ] 能区分「组件 Props」和「useState 局部状态」
- [ ] 看到 `{items.map(item => ...)}` 知道是在遍历列表生成 UI

---

## 阶段 2：应用启动与路由

**预计时间：** 1 天  
**前置要求：** 阶段 1

### 学习目标

- 追踪「用户打开网站 → 看到某个页面」的完整链路
- 理解 React Router 的路由配置
- 理解 `Layout` 如何统一包裹所有页面

### 必读文件（严格按顺序）

| 顺序 | 文件 | 关注点 |
|------|------|--------|
| 1 | `index.html` | 入口 HTML |
| 2 | `src/main.tsx` | React 挂载、`StrictMode`、`HelmetProvider` |
| 3 | `src/App.tsx` | `BrowserRouter`、`Routes`、`Route` |
| 4 | `src/components/Layout.tsx` | 导航 + 页脚 + 页面切换动画 |
| 5 | `src/components/Navbar.tsx` | 导航链接、`useLocation`、滚动效果 |

### 启动链路

```
index.html
  └── <script src="/src/main.tsx">
        └── createRoot(#root).render(<App />)
              └── BrowserRouter
                    └── Layout
                          ├── Navbar
                          ├── {当前 Route 对应的 Page}
                          └── Footer
```

### 路由对照表

| URL 路径 | 页面组件 | 文件 |
|----------|----------|------|
| `/` | 首页 | `src/pages/HomePage.tsx` |
| `/team` | 团队名片 | `src/pages/TeamPage.tsx` |
| `/works` | 作品集 | `src/pages/WorksPage.tsx` |
| `/projects` | 项目集 | `src/pages/ProjectsPage.tsx` |
| `/media` | 媒体库 | `src/pages/MediaPage.tsx` |
| `/about` | 关于我们 | `src/pages/AboutPage.tsx` |

### 核心概念

| 概念 | 说明 |
|------|------|
| `createRoot` | React 18 的挂载方式，把虚拟 UI 画进 DOM |
| `BrowserRouter` | 根据浏览器 URL 决定显示哪个页面 |
| `Route` | URL 路径与页面组件的映射 |
| `Link` | 不刷新整页的跳转链接 |
| `useLocation` | 获取当前 URL 路径（用于高亮导航） |
| `children` | Layout 接收的「中间页面内容」 |

### 小实验

- [ ] **实验 2-1：** 在 `App.tsx` 临时添加  
  `<Route path="/test" element={<div>测试页</div>} />`，访问 `/test` 验证。
- [ ] **实验 2-2：** 点击 Navbar 各链接，观察 URL 变化与页面切换动画。
- [ ] **实验 2-3（追踪练习 A）：**  
  从 `main.tsx` → `App.tsx` → `HomePage.tsx`，回答：首页是由哪条 `Route` 匹配的？

### 阶段验收

- [ ] 能画出从 `#root` 到具体 Page 的调用链
- [ ] 能解释 `Layout` 为什么让所有页面共享 Navbar 和 Footer
- [ ] 能新增一条临时路由并访问成功

---

## 阶段 3：数据层与状态管理

**预计时间：** 2 天  
**前置要求：** 阶段 2

### 学习目标

- 理解数据的「形状」（TypeScript 接口）
- 理解初始数据从哪里来
- 理解 Zustand 如何管理全局状态并持久化到浏览器

### 必读文件

| 顺序 | 文件 | 关注点 |
|------|------|--------|
| 1 | `src/data/brand.ts` | 品牌常量、`as const` |
| 2 | `src/data/initialData.ts` | 四类数据的 `interface` 与初始数组 |
| 3 | `src/store/useStore.ts` | 全局状态、增删方法、`persist` |
| 4 | `src/store/useLocaleStore.ts` | 语言状态的独立 store |

### 数据模型

| 类型 | 接口名 | 用途 | 初始数据变量 |
|------|--------|------|--------------|
| 团队成员 | `TeamMember` | 名片信息 | `initialTeamMembers` |
| 作品 | `Work` | 作品集 | `initialWorks` |
| 项目 | `Project` | 项目案例 | `initialProjects` |
| 媒体 | `MediaItem` | 照片/视频 | `initialMedia` |

### useStore 提供的 API

```typescript
// 读取
const { teamMembers, works, projects, media } = useStore();

// 添加
addTeamMember(member);
addWork(work);
addProject(project);
addMedia(mediaItem);

// 删除
removeTeamMember(id);
removeWork(id);
removeProject(id);
removeMedia(id);
```

### 核心概念

| 概念 | 说明 | 比喻 |
|------|------|------|
| `interface` | 数据结构模板 | 表格列定义 |
| 初始数据 | 首次加载的默认内容 | 展厅开幕时的展品 |
| Zustand `create` | 创建全局 store | 全公司共享的云文档 |
| `set()` | 更新 store | 修改文档内容 |
| `persist` | 持久化到 LocalStorage | 关闭浏览器后再打开仍保留 |
| 不可变更新 | `[...arr, newItem]` | 复印旧列表再追加，不直接改原数组 |
| `generateId()` | 生成唯一 id | 给新展品贴条码 |

### 小实验

- [ ] **实验 3-1：** 修改 `initialData.ts` 中某成员的 `name`，刷新页面看团队页变化。
- [ ] **实验 3-2：** 在团队页添加一名成员，刷新浏览器，确认数据仍在（验证 `persist`）。
- [ ] **实验 3-3（追踪练习 B）：** 在 `TeamPage.tsx` 找到删除按钮，确认它调用的是 `removeTeamMember`。
- [ ] **实验 3-4：** 打开浏览器 DevTools → Application → Local Storage，找到 `dream-of-youth-storage` 键，查看 JSON 结构。

### 阶段验收

- [ ] 能说出四类数据各自有哪些关键字段
- [ ] 能解释「页面组件 → useStore → initialData」的数据流
- [ ] 能解释为什么刷新后用户添加的数据不会丢失

---

## 阶段 4：页面与组件（核心业务）

**预计时间：** 3–5 天  
**前置要求：** 阶段 3

### 学习目标

- 读懂全部 6 个页面组件的业务逻辑
- 理解通用组件如何被页面复用
- 掌握「列表 + 弹窗 + 增删」这一重复模式

### 推荐阅读顺序（由简到繁）

| 顺序 | 文件 | 难度 | 主要内容 |
|------|------|------|----------|
| 1 | `src/components/AnimatedSection.tsx` | ★ | 滚动进入动画包装 |
| 2 | `src/components/CountUp.tsx` | ★ | 数字滚动动画 |
| 3 | `src/components/SEO.tsx` | ★★ | 页面 SEO 元信息 |
| 4 | `src/components/Footer.tsx` | ★★ | 页脚链接与联系信息 |
| 5 | `src/components/LanguageSwitcher.tsx` | ★★ | 中英文切换按钮 |
| 6 | `src/components/Navbar.tsx` | ★★★ | 导航、滚动、移动端菜单 |
| 7 | `src/pages/HomePage.tsx` | ★★★ | 首页四区块 |
| 8 | `src/pages/AboutPage.tsx` | ★★ | 团队介绍、联系表单 |
| 9 | `src/pages/TeamPage.tsx` | ★★★★ | 名片网格、添加弹窗、删除 |
| 10 | `src/pages/WorksPage.tsx` | ★★★★ | 分类筛选、作品详情 |
| 11 | `src/pages/ProjectsPage.tsx` | ★★★★ | 项目卡片、详情弹窗 |
| 12 | `src/pages/MediaPage.tsx` | ★★★★ | 照片墙、视频播放 |

### 读每个页面的固定四问

1. **数据从哪来？** → `useStore()` / `useTranslation()` / `brand.ts`
2. **展示什么？** → `return` 里的 JSX 结构
3. **用户能做什么？** → 点击、筛选、展开、提交表单
4. **怎么改数据？** → 调用 store 的 `addXxx` / `removeXxx`

### 各页面结构摘要

#### HomePage.tsx（首页）

| 区块 | 函数/组件 | 作用 |
|------|-----------|------|
| Hero | 全屏欢迎区 | 品牌口号、CTA 按钮 |
| StatsSection | 数据统计 | 从 `useStore` 读 `teamMembers.length` 等 |
| FeaturedSection | 精选内容 | 展示最新作品和项目 |
| QuickNavSection | 快速导航 | 跳转各板块的入口卡片 |

**关键代码位置：** 第 264 行 `StatsSection` 使用 `useStore()` 获取统计数据。

#### TeamPage.tsx（团队页）

| 子组件 | 作用 |
|--------|------|
| `TeamCard` | 单张成员名片，支持展开详情 |
| `AddMemberModal` | 添加成员的表单弹窗 |
| 页面主体 | `teamMembers.map()` 渲染网格 |

**数据流：** `useStore()` → `teamMembers` → `TeamCard` → 删除时 `removeTeamMember(id)`

#### WorksPage.tsx（作品集）

- 分类筛选：`全部 / 设计 / 摄影 / 视频 / 其他`
- `WorkDetailModal`：作品详情大图弹窗
- 悬浮显示删除按钮

#### ProjectsPage.tsx（项目集）

- 项目卡片：封面、标题、技术栈标签
- `ProjectDetailModal`：完整描述、参与成员
- 外部链接跳转

#### MediaPage.tsx（媒体库）

- 照片墙网格 + `PhotoModal` 大图
- 视频卡片 + `VideoModal` 播放器

#### AboutPage.tsx（关于我们）

- 团队愿景、使命、价值观（偏静态文案）
- 联系信息与表单

### 小实验

- [ ] **实验 4-1：** 修改 `HomePage.tsx` 中某个统计卡片的 `suffix` 或文案键，观察首页变化。
- [ ] **实验 4-2：** 在团队页完成一次「添加 → 查看 → 删除」全流程，对照代码逐步跟踪。
- [ ] **实验 4-3：** 在作品页切换分类筛选，找到控制筛选逻辑的 `useState` 变量。
- [ ] **实验 4-4：** 对比 `TeamPage` 和 `WorksPage`，列出它们共同的 UI 模式（网格 + 弹窗 + 删除）。

### 阶段验收

- [ ] 能不看代码说出 6 个页面各自的核心功能
- [ ] 能独立追踪 HomePage 中「成员数量」的数据来源（`teamMembers.length`）
- [ ] 能解释 TeamPage 添加成员的完整流程（表单 → `addTeamMember` → 网格更新 → LocalStorage）

---

## 阶段 5：样式、动画与国际化

**预计时间：** 2–3 天  
**前置要求：** 阶段 4

### 学习目标

- 理解 Tailwind CSS 在本项目中的用法
- 理解 Framer Motion 的常见动画模式
- 理解中英文切换的实现机制

### 必读文件

| 顺序 | 文件 | 关注点 |
|------|------|--------|
| 1 | `tailwind.config.js` | 颜色、字体、自定义动画 |
| 2 | `src/index.css` | 全局样式、`@layer`、自定义类 |
| 3 | `src/i18n/types.ts` | 翻译对象的结构类型 |
| 4 | `src/i18n/locales/zh.ts` | 中文文案 |
| 5 | `src/i18n/locales/en.ts` | 英文文案 |
| 6 | `src/i18n/index.ts` | 翻译汇总、`getMemberLocale` |
| 7 | `src/hooks/useTranslation.ts` | `useTranslation` Hook |
| 8 | `src/components/LanguageSwitcher.tsx` | 语言切换 UI |

### Tailwind 在本项目中的用法

- 类名直接写在 JSX 的 `className` 上，如 `className="text-primary bg-background"`
- 主题色在 `tailwind.config.js` 的 `colors` 中定义（`primary`、`secondary`、`accent` 等）
- 自定义组件类在 `index.css` 的 `@layer components` 中（如 `glass-card`、`gradient-border-hover`）

### Framer Motion 常见模式

| API | 用途 | 出现位置示例 |
|-----|------|--------------|
| `motion.div` | 带动画的 div | Layout 页面切换 |
| `initial` / `animate` / `exit` | 进入/退出动画 | Layout.tsx |
| `whileInView` | 滚动到视口时触发 | AnimatedSection.tsx |
| `AnimatePresence` | 退出动画管理 | Layout、弹窗 |
| `layout` | 布局变化动画 | TeamCard |

### 国际化（i18n）流程

```
用户点击 LanguageSwitcher
    → toggleLocale()（useLocaleStore）
    → locale 变为 "zh" 或 "en"
    → useTranslation() 返回对应语言的 t 对象
    → 组件使用 t.nav.home、t.home.heroTitle 等
    → LocaleSync 更新 <html lang="...">
```

**成员双语内容：** 部分成员在 `zh.ts` / `en.ts` 的 `members[id]` 中有独立翻译，通过 `getMemberLocale(locale, memberId)` 获取。

### 小实验

- [ ] **实验 5-1：** 修改 `tailwind.config.js` 中 `primary` 颜色，观察全站主色调变化。
- [ ] **实验 5-2：** 修改 `zh.ts` 中 `home.heroTitle`，刷新看首页标题。
- [ ] **实验 5-3：** 点击语言切换按钮，用 DevTools 观察 `<html lang>` 属性变化。
- [ ] **实验 5-4：** 给 `AnimatedSection` 增大 `delay` 参数，感受区块出现节奏变化。

### 阶段验收

- [ ] 能修改一个主题色并预测影响范围
- [ ] 能独立修改某页面的中英文文案
- [ ] 能解释 `useLocaleStore` 与 `useStore` 的分工（语言 vs 业务数据）

---

## 阶段 6：构建与部署

**预计时间：** 1 天  
**前置要求：** 阶段 5

### 学习目标

- 理解 Vite 构建配置
- 理解 SEO 预渲染的作用
- 了解 Cloudflare Pages 部署流程

### 必读文件

| 顺序 | 文件 | 关注点 |
|------|------|--------|
| 1 | `vite.config.ts` | 插件、预渲染、路径别名 |
| 2 | `template.html` | 预渲染 HTML 模板 |
| 3 | `tsconfig.json` | TypeScript 配置、`@/` 路径 |
| 4 | `wrangler.toml` | Cloudflare 部署配置 |
| 5 | `docs/deploy-cloudflare.md` | 部署步骤文档 |
| 6 | `scripts/check_build.py` | 构建检查脚本（可选） |

### 构建流程

```
npm run build
    ├── tsc -b          # TypeScript 类型检查
    └── vite build      # 打包 JS/CSS/静态资源
            └── prerenderStatic  # 为各路由生成静态 HTML（SEO）
```

### 核心概念

| 概念 | 说明 |
|------|------|
| 路径别名 `@/` | 指向 `src/`，避免 `../../../` |
| 预渲染 | 构建时为每个路由生成含 meta 的 HTML，利于搜索引擎 |
| `sourcemap: 'hidden'` | 生产环境隐藏 source map |
| Wrangler | Cloudflare 官方 CLI，用于部署 |

### 小实验

- [ ] **实验 6-1：** 运行 `npm run build`，查看 `dist/` 目录结构。
- [ ] **实验 6-2：** 运行 `npm run preview`，在本地预览生产版本。
- [ ] **实验 6-3：** 阅读 `vite.config.ts` 中 `routes` 数组，对照各页面的 SEO title。
- [ ] **实验 6-4：** 阅读 `docs/deploy-cloudflare.md`，了解上线步骤（无需实际部署）。

### 阶段验收

- [ ] 能解释 `dev` 与 `build` 的区别
- [ ] 能说出预渲染对 SEO 的帮助
- [ ] 知道修改生产配置应看哪个文件

---

## 12 天推荐日程

| 天 | 学习内容 | 验收 |
|----|----------|------|
| 第 1 天 | 阶段 0：工具链 + 跑通 `npm run dev` | 能打开首页 |
| 第 2 天 | 阶段 1：语法 + 读简单组件 | 能解释 import/export |
| 第 3 天 | 阶段 2：main → App → Layout → Navbar | 能追踪路由 |
| 第 4 天 | 阶段 3：initialData + useStore | 能改数据并持久化 |
| 第 5 天 | 阶段 4a：HomePage 全文 | 能说出 4 个 Section |
| 第 6 天 | 阶段 4b：TeamPage 增删流程 | 能跟踪 add/remove |
| 第 7 天 | 阶段 4c：WorksPage + ProjectsPage | 理解筛选与 Modal |
| 第 8 天 | 阶段 4d：MediaPage + AboutPage | 读完所有页面 |
| 第 9 天 | 阶段 5a：Tailwind + index.css | 能改颜色 |
| 第 10 天 | 阶段 5b：i18n 全套 | 能改中英文文案 |
| 第 11 天 | 阶段 5c：Framer Motion 动画 | 理解常用 API |
| 第 12 天 | 阶段 6 + 总复盘 | 能不看代码讲架构 |

---

## 常见修改场景速查

| 想改什么 | 改哪个文件 |
|----------|-----------|
| 团队成员信息 | `src/data/initialData.ts` → `initialTeamMembers` |
| 作品/项目/媒体 | `src/data/initialData.ts` 对应数组 |
| 品牌名/口号 | `src/data/brand.ts` |
| 界面中文文案 | `src/i18n/locales/zh.ts` |
| 界面英文文案 | `src/i18n/locales/en.ts` |
| 导航菜单 | `src/components/Navbar.tsx` → `navPaths` |
| 主题颜色 | `tailwind.config.js` → `colors` |
| 网站标题（HTML） | `index.html` → `<title>` |
| SEO（各页） | `src/components/SEO.tsx` + 各 Page 中的 `<SEO />` |
| 新增页面 | `App.tsx` 加 Route + 新建 `pages/XxxPage.tsx` |

---

## 概念总结（学完全部阶段后应掌握）

| 类别 | 关键概念 |
|------|----------|
| 工具链 | npm、Vite、dev/build/preview |
| 入口 | index.html、main.tsx、#root |
| 路由 | BrowserRouter、Route、Link、useLocation |
| 组件 | function 组件、JSX、props、children |
| 状态 | useState（局部）、Zustand（全局）、persist |
| 类型 | interface、type、as const |
| 样式 | Tailwind className、tailwind.config.js |
| 动画 | framer-motion、AnimatedSection |
| i18n | useLocaleStore、useTranslation、locales |
| 数据 | initialData、useStore、CRUD |
| 构建 | vite build、预渲染、Cloudflare |

---

## 练习参考答案

<details>
<summary>练习 A：首页是由哪条 Route 匹配的？</summary>

`App.tsx` 中：`<Route path="/" element={<HomePage />} />`  
链路：`main.tsx` → `<App />` → `Routes` → path 为 `/` 时渲染 `HomePage`。

</details>

<details>
<summary>练习 B：首页「成员数量」来自哪个变量？</summary>

`HomePage.tsx` 的 `StatsSection` 组件（约第 264 行）：

```typescript
const { teamMembers, works, projects, media } = useStore();
// ...
{ icon: Users, value: teamMembers.length, ... }
```

成员数 = `teamMembers.length`，数据来自 `useStore()`。

</details>

<details>
<summary>练习 C：删除成员调用了哪个函数？</summary>

`TeamPage.tsx`（约第 358、392 行）：

```typescript
const { teamMembers, addTeamMember, removeTeamMember } = useStore();
// ...
<TeamCard member={member} onDelete={removeTeamMember} />
```

点击删除 → `TeamCard` 的 `onDelete(member.id)` → `removeTeamMember(id)`。

</details>

---

## 学完之后建议的下一步

1. **改真实内容：** 按 [content-guide.md](./content-guide.md) 替换虚拟数据为团队真实信息。
2. **小功能练习：** 例如给 WorksPage 加搜索框、给 AboutPage 表单加校验。
3. **阅读扩展：** [backend-plan.md](./backend-plan.md) 了解若加后端 API 如何改造。
4. **部署上线：** 按 [deploy-cloudflare.md](./deploy-cloudflare.md) 部署到生产环境。

---

*文档版本：与项目 Dream of Youth / Panzerknacker 代码库同步。学习过程中可在 issue 或笔记中记录疑问，逐阶段攻克。*
