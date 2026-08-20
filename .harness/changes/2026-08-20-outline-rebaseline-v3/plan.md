# 自主旅游规划实战大纲 V3 方案

## 推荐方案

采用“四轴、三层、两段”结构：

- 四轴：产品轴、运行时 Agent 轴、工程 Harness 轴、前端体验轴。
- 三层：`LW` 能力分组、`C-NNN` 交付增量、`T-NN` 实现任务。
- 两段：先完成全局蓝图和全量 Change Backlog，再按 DAG 逐张实战。

## 第一性原理评审

- 真实目标：在编码前固定全项目方向和依赖，使后续每篇实战都有可评审的规格真相源。
- 最小充分产物：一份完整大纲，覆盖 TXT、固定五 Agent、Harness、前端和全量 Change 规划入口。
- 真实约束：Python、AgentScope、固定五 Agent、A2A/Nacos、地图 MCP、PlanNotebook、Hook、HITL、Skills 与前端工作台。
- 不必要约束：参考项目的 16 张 Change、Java 模块、依赖版本和实施时长。

## 大纲结构

1. 第一部分：方法、项目合同与 Harness。
2. 第二部分：产品、领域、接口、数据与评测蓝图。
3. 第三部分：Python + AgentScope 与固定五 Agent 运行时蓝图。
4. 第四部分：运行时 Skills、Tools、证据和确定性质量门。
5. 第五部分：PlanNotebook、Hook、HITL、MCP、A2A 与 Nacos。
6. 第六部分：小红书风格 Vue 前端与真实规划闭环。
7. 第七部分：全量 Change Backlog、DAG、关键路径和实战编排。
8. 第八部分：每张 Change 的 SDD/TDD/Harness 逐张交付模板。
9. 第九部分：集成、质量、发布与综合验收。

## 变更文件

- `AgentScope自主规划实战大纲.md`
- `.harness/changes/2026-08-20-outline-rebaseline-v3/spec.md`
- `.harness/changes/2026-08-20-outline-rebaseline-v3/plan.md`
- `.harness/changes/2026-08-20-outline-rebaseline-v3/tasks.md`
- `.harness/changes/2026-08-20-outline-rebaseline-v3/review.md`
- `.harness/changes/2026-08-20-outline-rebaseline-v3/verify.md`

## 验证

- 结构探针：部分和章节编号连续。
- TXT 覆盖探针：原始主题全部映射。
- 合同探针：五 Agent、Python、AgentScope、PlanNotebook、Hook、Skills、A2A、Nacos、MCP、HITL 均出现且语义一致。
- 流程探针：SDD、TDD、六阶段、全量 Change Backlog、DAG 和逐张收敛完整。
- Markdown 链接与本地资产路径检查。

## 风险和回退

- 风险：大纲过度详细，再次把远期实现假设当成事实。缓解：只锁定能力、契约、验收和依赖，版本与低层设计留给对应 Change。
- 风险：前端叙事压过 Agent 实战主线。缓解：前端作为一条并行能力轴，最终在 REST/SSE 和 E2E 汇合。
- 回退：本次为纯 Markdown 文档变更，可通过恢复旧大纲内容回退；不改数据和运行时状态。

## 执行契约

- Intent Lock：只生成新大纲和本次文档证据。
- Scope Fence：不生成业务代码，不创建未来完整 Change Backlog，不修改前端实现。
- Approved Behavior：新大纲必须在实战编码前安排“生成全量本地 Change + DAG + 审批”。
- Rewind Trigger：如果发现 TXT 主题漏项、五 Agent 被改写、参考 Java 假设混入或远期能力被写成已实现，回到 Spec 修正。
