# 大纲图与前端交互方案计划

状态：completed  
日期：2026-08-20

## 推荐方案

建立一份根级中文评审稿，将内容分为四层：

1. 项目建设总纲：M0–M9 与 8 篇、23 章映射。
2. 两条流水线：开发 Harness 如何生产产品，产品运行时如何服务旅行用户。
3. 最终前端：产品定位、屏幕结构、桌面/移动布局和可见状态。
4. 触发机制：主动触发、自动编排、HITL、失败降级、重规划和事件流建议。

## 第一性原理评审

- 真实目标不是展示 Agent 技术，而是让用户更快得到可信、可修改的旅行方案。
- 最小产品闭环是“提交意图 → 必要澄清 → 规划 → 校验 → 用户修改 → 最终交付”。
- 地图和时间线直接回答“去哪、何时去、怎么走”，应成为主视觉；Agent 运行细节只能作为辅助透明度。
- 多 Agent、MCP、A2A 和 Nacos 不改变普通用户的核心心智模型，因此不应制造额外前端复杂度。

## 信息与状态数据流

```text
用户意图/结构化约束
→ Trip Orchestrator
→ 运行时 Skills
→ 只读 Tools 与外部证据
→ 确定性约束校验
→ 结构化 TripPlan
→ 前端时间线、地图、预算、证据和决策界面
```

## 变更文件

- `AgentScope自主规划实战大纲图与前端交互方案.md`
- `.harness/changes/2026-08-20-outline-map-and-frontend-concept/spec.md`
- `.harness/changes/2026-08-20-outline-map-and-frontend-concept/plan.md`
- `.harness/changes/2026-08-20-outline-map-and-frontend-concept/tasks.md`
- `.harness/changes/2026-08-20-outline-map-and-frontend-concept/execution-contract.md`
- `.harness/changes/2026-08-20-outline-map-and-frontend-concept/verification.md`
- `.harness/PROJECT_STATE.md`

## 验证

- 检查主文档是否包含 8 篇、23 章、M0–M9 和 8 个运行时 Skills。
- 检查 Mermaid 代码块数量和闭合情况。
- 检查前端状态、人工接管、安全边界和 MVP 边界是否完整。
- 检查项目内 Markdown 相对链接。
- 检查未产生业务代码文件。

## 风险和回退

- 风险：把概念事件名误读为正式 API。缓解：明确标记为交互语义，不构成接口批准。
- 风险：将 Agent 过程暴露过多。缓解：只展示任务摘要和证据，不展示原始思维链。
- 风险：把可选架构能力变成首版依赖。缓解：MVP 明确保留单 Agent、本地 Tool 合同和最少页面。
- 回退：本次全部为独立 Markdown 文档，可删除本变更包、主评审稿并恢复 `PROJECT_STATE.md` 索引。

