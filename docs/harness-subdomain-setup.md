# 方案 A：harness.prism-mlb.top 子域名绑定 + 官网入口

目标：

| 地址 | 应用 |
|------|------|
| `https://prism-mlb.top` | Dream of Youth（现有 Cloudflare Pages） |
| `https://harness.prism-mlb.top` | Harness Studio（独立 Worker / 独立 Git） |

官网通过导航外链进入 Harness，**不合并两个代码仓**。

---

## 第一部分：部署并绑定 Harness Studio

> 在 **Harness_Studio** 仓库操作，不要在 Dream of Youth 仓里 `npm run build` Harness。

### 0. 前置检查

- [ ] 已安装 Node.js ≥ 20
- [ ] 已登录 Cloudflare（与 `prism-mlb.top` 同一账号更省事）
- [ ] 域名 `prism-mlb.top` 的 DNS 已由 Cloudflare 代理（橙云）或至少能改 DNS
- [ ] 本机可进入：`C:\Users\Lenovo\Desktop\AI_project_all\Harness_Studio`

### 1. 本地确认能跑

```bash
cd C:\Users\Lenovo\Desktop\AI_project_all\Harness_Studio\harness-studio
npm install
npm run db:push
npm run dev
```

浏览器打开 `http://localhost:3000`，确认三大模块页面可访问。

### 2. 登录 Wrangler 并部署 Worker

`wrangler.toml` 必须放在 **Next 应用目录** `harness-studio/`（与 OpenNext 同级）。  
根目录只有跳转脚本；CI 若在根目录 `bun install` 显示 `No packages!` 是正常的。

**推荐：本机部署（最稳）**

```bash
cd C:\Users\Lenovo\Desktop\AI_project_all\Harness_Studio\harness-studio
npx wrangler login
npm install
npm run cf-deploy
```

或从仓库根目录：

```bash
cd C:\Users\Lenovo\Desktop\AI_project_all\Harness_Studio
npm run build:deploy
```

当前线上临时域示例：`https://harnessstudio.15196771992.workers.dev`

#### Cloudflare Git 自动构建失败时

典型报错（日志断在 `build.js:26`）：

```text
No `wrangler.(toml|json|jsonc)` config file found.
```

原因：构建在 `harness-studio/` 里跑，但以前 `wrangler.toml` 只在仓库根目录。  
**已修复：** 配置已放到 `harness-studio/wrangler.toml`。请把该改动 **push 到 Harness_Studio 的 git**，再重新触发 Build。

Workers Builds 建议设置：

| 项 | 建议值 |
|----|--------|
| Root directory | `harness-studio`（若界面支持） |
| Build command | `npm run cf-build` 或 `npx opennextjs-cloudflare build` |
| Deploy command | `npx wrangler deploy` |

> 若 `better-sqlite3` / OpenNext 仍失败：可继续用已成功的 workers.dev，或改用 `阿里云部署指南.md`；子域名绑定逻辑不变。

### 3. 在 Cloudflare 绑定自定义子域名

**重要：** 先「Connect domain」，让 Cloudflare **自动**写 DNS。  
若你已手动加过错误/冲突的 `harness` 记录，Worker 界面会转圈后无提示——先删掉再绑。

#### 方式 A — Workers Custom Domains（推荐）

1. **Domains** → 点进 **`prism-mlb.top`** → **DNS** → **Records**
2. 若已有 Name=`harness` 的记录：**删除它**（避免和自动绑定冲突）
3. 打开 **Workers & Pages** → 点开 Worker（线上为 `harnessstudio`，对应 `harnessstudio.*.workers.dev`）
4. **Settings** → **Domains & Routes** → **Add** → **Custom Domain**
5. 输入整段：`harness.prism-mlb.top` → 保存  
6. 回到 DNS，应自动出现 `harness` 记录（由 Cloudflare 管理）

> Worker 列表里**不会「搜索」你手写的 DNS 记录**。绑定只能在 Worker → Custom Domain 完成；DNS 只是结果。

#### 方式 B — 仅当 A 失败：Routes

1. 同一 Worker → **Domains & Routes** → **Add** → **Route**
2. Route：`harness.prism-mlb.top/*`
3. Zone：`prism-mlb.top`
4. 再在 DNS 加：Type=`CNAME`，Name=`harness`，Target=`harnessstudio.15196771992.workers.dev`，Proxy=开

#### 不要做的事

- 不要去阿里云创建子域名（NS 已在 Cloudflare）
- 不要指望「只加 DNS、不在 Worker 里 Connect」就能绑上
- 官网入口可暂时用 workers.dev（本仓 `BRAND.harnessStudioUrl` 已临时指向它）

### 4. 验证

```text
https://harness.prism-mlb.top
```

- [ ] HTTPS 正常（锁标）
- [ ] 首页 /reverse /orchestrate /dashboard 可打开
- [ ] 与 `https://prism-mlb.top` 互不影响

### 5.（可选）把子域名写进 Harness 的 wrangler

若希望配置即代码，可在 Harness 仓根 `wrangler.toml` 增加（按你账号实际 zone 微调）：

```toml
routes = [
  { pattern = "harness.prism-mlb.top/*", zone_name = "prism-mlb.top" }
]
```

更稳妥仍以 Dashboard「Custom Domain」为准，避免 zone_id 配错。

---

## 第二部分：官网加入口（Dream of Youth）

本仓已改动的文件：

| 文件 | 改动 |
|------|------|
| `src/data/brand.ts` | 增加 `harnessStudioUrl` |
| `src/i18n/types.ts` | `nav.harness`、`common.openProduct` |
| `src/i18n/locales/zh.ts` / `en.ts` | 中英文案 |
| `src/components/Navbar.tsx` | 桌面/移动端外链「Harness」 |
| `src/components/Footer.tsx` | 页脚「产品」外链 |

### 本地预览官网入口

```bash
cd "C:\Users\Lenovo\Desktop\AI_project_all\Dream of Youth"
npm run dev
```

检查导航栏最右侧附近是否有 **Harness**，点击应新开 `https://harness.prism-mlb.top`。

### 发布官网

```bash
npm run deploy:pages
```

（或你现有的 Pages 发布流程。）

> **顺序建议**：先完成第一部分让子域名真正可打开，再发布官网；否则入口会暂时 404。若需先上线入口，可暂时把 `BRAND.harnessStudioUrl` 指到 `*.workers.dev`。

---

## 第三部分：验收清单

- [ ] `harness.prism-mlb.top` 可访问 Harness Studio
- [ ] `prism-mlb.top` 仍是团队官网
- [ ] 官网 Navbar / Footer 的 Harness 外链正确且 `target="_blank"`
- [ ] 两个项目仍是**两个独立 Git 仓库**，各自 push、各自部署

---

## 常见问题

**Q：子域名要钱吗？**  
A：不用。主域名年费已付即可；Cloudflare 免费套餐一般可绑自定义域名。

**Q：和官网是不是同一个 Pages 项目？**  
A：不是。官网是 Pages（静态 `dist`）；Harness 是 Worker（OpenNext）。只是共用同一 DNS 区域。

**Q：Git 怎么推？**  
A：Harness 在自己的 remote 上 `git push` 后重新 `npm run build:deploy`；官网改入口后在 Dream of Youth 仓 push 并部署 Pages。
