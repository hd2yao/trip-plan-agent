# 参考项目对比与取舍

日期：2026-08-20  
参考基线：[`huazai-trip-plan@agent-chapter-2`](https://gitcode.com/huazaiteam/huazai-trip-plan/tree/agent-chapter-2)、该仓库 Chapter 3–8 提交演进、[`huazai-py-agent/agent-front`](https://gitcode.com/huazaiteam/huazai-py-agent/tree/master/agent-front)

## 第一性原理拆解

1. Harness 解决的是“开发 Agent 如何可靠地把需求推进到验证完成”，与 Java/Python 无关。
2. 业务 Agent 的数量和职责属于产品合同；本项目由原始 TXT 先验固定五 Agent，不能被通用的“最小架构”原则覆盖。
3. 技术栈只影响工程结构、依赖、命令、Schema 实现和部署适配；不能直接复制 Java API、Maven、Spring 或参考仓库的完成状态。
4. 文档只有在能驱动状态、门禁、回退和证据时才有价值；重复事实入口会降低可靠性。

## 核心差异

| 维度 | 参考项目做得好的地方 | 本轮之前的缺口 | 本轮处理 |
|---|---|---|---|
| 实施路线 | Chapter 3–8 展示了 Roadmap 驱动 Change 的方法 | 只有日期式文档记录，没有下一项可执行导航 | 只保留生成机制；最初误映射的预编号清单已撤销，改由本地事实生成工作流 |
| 变更闭环 | 每个 C-NNN 有 change、review、verify，能区分计划与证据 | Spec/plan/tasks 较完整，但缺稳定状态机和统一三类回执 | 新增模板和六阶段状态机，保留复杂变更的扩展文档 |
| Owner | Owner Agent 统一编排工程阶段 | Owner 已存在，但与旧大纲的单 Agent 路线冲突 | Owner 明确守护固定五 Agent，并与运行时 Supervisor 分离 |
| Rules | SDD/TDD、工程、流程、编码、运行可靠性职责分明 | 缺独立运行时可靠性和明确的 A2A/Nacos 失败策略 | 新增可靠性规范，补 A2A、Nacos、容量、降级和回滚边界 |
| Wiki/ADR | 有架构决策入口，减少跨 Change 重复争论 | 业务/接口/数据较强，但无统一 ADR | 新增八项 ADR；AgentScope、五 Agent、A2A/Nacos、Skills、HITL、Vue 均有状态 |
| Skills | 六个开发 Skills 对应工程流水线 | 六个 Skills 已有，但状态输入输出和 Change 收据不一致 | 统一到 analyzing/coding/testing/reviewing/ci/verifying |
| 产品合同 | 后续章节以 Owner 驱动实际模块落地 | 大纲错误改写为“先单 Agent、再决定是否拆分” | 按 TXT 恢复 Supervisor + XHS + Route + Itinerary + Budget 固定架构 |
| 前端工程 | `agent-front` 体现 Router、Pinia、models、services 的分层 | 只有单文件静态 HTML 原型 | 独立实现 Vue Router/Pinia/models/services/components/views Mock 前端 |

## 本项目保留的优势

- 比参考 Harness 更明确的数据来源、平台合规、证据、TTL、Prompt Injection 和隐私边界。
- 比参考 Harness 更完整的 Golden Cases、Agent 评测、费用/Token/循环预算和人工批准约束。
- 已有前端 Design Lock、视觉硬门、响应式与可访问性合同；不把前端当作末尾展示壳。
- 对复杂变更保留 `spec/plan/tasks/execution-contract`，同时兼容 `change/review/verify` 的统一状态收据。

## 有意不一致的部分

- 不复制 Java 包结构、Spring/Maven 命令、依赖版本和已实现模块状态。
- 不把参考项目 Chapter 3–8 的完成状态映射为本项目完成状态；当前仍没有 Python Agent 后端。
- `agent-front` 所在仓库根目录未发现可确认的 LICENSE，因此不复制源码、Logo 或资产，只采用通用工程分层思路。
- Constitution 和 Project State 不保留为独立权威入口；长期规则进入 `rules/wiki`，当前状态进入 `ROADMAP + Change`。

## 收敛结论

核心 Harness 已在职责层对齐参考项目，并针对 Python、固定五 Agent、来源合规和前端体验做了项目化增强。下一候选是本地五 Agent 可执行纵切工作流；它只有在用户选择、生成实际 Change 并批准后才能进入实现，目标目录和 Vue Mock 不代表 Python 运行时已经实现。
