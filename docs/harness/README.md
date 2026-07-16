# Harness + Loop 工作流（Dream of Youth）

本目录把 Harness Studio 导出的 **worker-leader** 配置，落到本仓库可执行的约定。

## 已落地文件

| 路径 | 作用 |
|------|------|
| `AGENTS.md` | 总合同：角色、控制流、阶段、质量门 |
| `.cursor/rules/orchestration.mdc` | 始终生效的编排约束 |
| `.cursor/rules/agent-*.mdc` | 按文件类型自动激活的角色规则 |
| `.cursor/hooks.json` | Agent 结束时提醒走 harness 验收 |
| `docs/harness/loop-prompts.md` | 复制即用的 Loop / 任务提示词 |
| `docs/harness/runbook.md` | 人工操作手册 |

相对原 JSON 的修正：

1. **控制流改为真正的主从**：Orchestrator 派发，不再错误地以 Frontend 为枢纽  
2. **文件范围贴合本仓**：`pages/`、`store/`、`i18n/` 等  
3. **阶段感知**：showcase / portfolio / platform，后端可声明 N/A  

## 怎么用（最短路径）

在 Cursor 对话里粘贴：

```text
按 AGENTS.md 的 worker-leader harness 执行。
目标：……
阶段：showcase | portfolio | platform
验收：……
```

编排者会按 `AGENTS.md` 拆成 Frontend / Backend / Test / Doc 子任务。

周期性巡检（Cursor Loop skill）：

```text
/loop 30m 按 docs/harness/loop-prompts.md 的「健康巡检」跑一轮烟雾检查
```

详见 `loop-prompts.md`。
