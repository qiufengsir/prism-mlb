# Loop 提示词模板

配合 Cursor `/loop` 或单次 Agent 任务使用。占位符用真实目标替换。

---

## 1. 主从功能交付（默认）

```text
按 AGENTS.md worker-leader harness 执行。

目标：<例如：为作品集增加按年份分组的展示>
阶段：portfolio
约束：
- 用户可见文案走 i18n（zh + en）
- 不引入后端，除非验收明确要求
- 保持现有视觉语言

验收：
- [ ] 对应页面可浏览新交互
- [ ] npm run check 通过
- [ ] 文档已更新 docs/ 相关页面（若行为变化）

派发顺序：Orchestrator → Frontend → Test → Doc（Backend 仅在需要时）
```

---

## 2. 展示站内容更新（showcase）

```text
角色：Frontend Worker + Doc Writer（Backend = N/A）
目标：更新成员/作品/项目真实内容
范围：src/data/initialData.ts、必要时 brand.ts 与 i18n members
验收：页面展示新内容；content-guide 若流程变化则同步
```

---

## 3. 平台化（引入 API）

```text
按 AGENTS.md，阶段 = platform。
目标：将团队成员 CRUD 从 LocalStorage 迁到 API（对齐 docs/backend-plan.md 方案二精简版）
派发：
1. Orchestrator 锁定 OpenAPI 契约
2. Backend Worker 实现读写 + 鉴权（写操作）
3. Frontend Worker 改为 API 客户端并保留空/错状态
4. Test Engineer 补集成与烟雾 E2E
5. Doc Writer 更新 project-summary / backend-plan / API 文档
验收：访客只读；管理员可写；build 通过
```

---

## 4. 健康巡检（适合 /loop）

```text
烟雾巡检（只读优先，不改无关文件）：
1. 确认关键路径仍存在：src/App.tsx 路由、Navbar、useStore、i18n
2. 运行 npm run check；失败则定位首个错误并最小修复
3. 若有未提交危险变更（密钥、.env），报告不要提交
4. 输出三行摘要：通过项 / 失败项 / 建议下一动作
```

建议：`/loop 30m` 或 `/loop 1h` 挂上面对话。

---

## 5. 发版流水线（Pipeline 变体）

```text
流水线一次性执行：
1. check → 2. build → 3. 核对 docs/project-summary 与真实路由是否一致
4. 列出 deploy:pages 前置检查清单（不自动部署，除非用户明确要求）
```

---

## 6. PR / 变更并行审查（Parallel 变体）

```text
对当前工作区未提交变更做并行审查摘要：
- 安全：有无秘密、危险 shell
- 产品：是否破坏展示站定位
- 质量：TS/i18n/路由一致性
合并为一份审查报告，按严重程度排序
```
