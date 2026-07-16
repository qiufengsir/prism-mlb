# Harness Runbook

## 角色何时上场

| 任务类型 | Orchestrator | Frontend | Backend | Test | Doc |
|----------|:------------:|:--------:|:-------:|:----:|:---:|
| 改文案 / 成员数据 | ○ | ● | | ○ | ○ |
| 新页面 / 新作品交互 | ● | ● | | ● | ○ |
| 接入真实 API | ● | ● | ● | ● | ● |
| 只写文档 | ○ | | | | ● |
| 发版检查 | ● | | | ● | ○ |

● 必选 · ○ 按需

## 推荐对话开场白

**扩作品集：**

> 按 AGENTS.md，阶段 portfolio：增强 Works 页 ……

**未来挂团队工具入口：**

> 按 AGENTS.md，阶段 platform：在导航增加「能力 / 工具」入口页，先纯前端落地，API 预留 ……

## 与 Cursor Loop 的关系

| 机制 | 用途 |
|------|------|
| `AGENTS.md` + rules | 每次对话的角色契约（Harness） |
| `/loop …` | 按间隔重复同一提示词（巡检、盯构建） |
| hooks `stop` | Agent 收尾时提醒验收清单 |

停止 loop：在对话中明确说「停止 loop / stop the loop」。

## 验收命令

```bash
npm run check
npm run build
npm run lint
```

部署（仅当明确要求时）：

```bash
npm run deploy:pages
```
