# Python Harness 基线重构 Spec

状态：completed  
日期：2026-08-20  
来源：用户纠偏、`AgentScope 自主规划实战.txt`、参考项目 `huazai-trip-plan` 与 `huazai-py-agent/agent-front`

> 部分替代：本变更当时把参考项目后续产出的预编号路线图映射到本地，这一产物已由 `../2026-08-20-local-roadmap-regeneration/spec.md` 撤销并改为本地事实生成；Harness、五 Agent、大纲和 Vue Mock 的其余验收仍有效。

## 背景和目标

当前项目把原始 TXT 中已经确定的五 Agent 分布式旅游规划架构误写成“单 Agent 优先、按证据再拆分”。本变更恢复原始产品合同，并在保留 Python 技术路线的前提下，使项目级 Harness 与参考项目的核心闭环一致：Owner、Rules、六阶段 Skills、Wiki、Changes 状态机和实战路线图共同驱动后续实现。

同时，`constitution.md` 与 `PROJECT_STATE.md` 中仍有有效规则和事实，但它们与 `.harness/rules/`、`.harness/wiki/`、`.harness/changes/` 重叠。本变更将有效内容迁移到对应权威文件后删除这两个重复入口。

## 第一性原理结论

- 技术栈差异只改变代码、工具链和部署实现，不改变 Harness 的职责结构。
- 五 Agent、主管自主分解、A2A/Nacos、MCP、Hook/HITL 是用户给定的目标架构，不作为可选实验。
- Harness 的价值由可执行状态机、依赖路线图、门禁和验证收据证明，而不是文档数量证明。
- 前端工程只消费后端合同，不直接调用 Agent；参考仓库仅用于结构与交互学习，不复制许可证不明代码或资产。

## 范围

- 修正项目级 `AGENTS.md` 的事实源、加载顺序、五 Agent 合同和六阶段流水线。
- 将 Constitution 原则归并到相关 Rules、Owner、Wiki 和 Changes 规范。
- 将 Project State 的导航与当前状态归并到 `.harness/README.md` 和 `.harness/changes/ROADMAP.md`。
- 删除 `.harness/constitution.md` 和 `.harness/PROJECT_STATE.md` 及其所有活动引用。
- 补充参考项目已具备而当前缺少的架构决策、运行时可靠性和 Change 模板；当时附带的参考结果映射路线图现已撤销。
- 修订六个项目级 Skills，使其围绕 `change -> coding -> testing -> reviewing -> ci -> verifying -> done` 工作。
- 修订业务、接口和数据 Wiki，固定五 Agent 角色及 A2A/Nacos/MCP/HITL 合同，同时保留 Python Schema、来源证据和合规边界。
- 修订主大纲，移除“单 Agent 优先”和“Nacos 可选”路线，恢复原始 TXT 的五 Agent 实战主线。
- 基于现有 HTML Design Lock 和 `agent-front` 的工程分层，独立生成 Vue 3 前端工程版本。

## 非目标

- 不实现 Python Agent、后端 API、Nacos、MCP、LLM、数据库或外部内容源。
- 不接入真实小红书账号、Cookie、地图密钥、模型密钥或生产环境。
- 不复制参考项目源码、图片、Logo 或独特品牌资产。
- 不把前端 Mock 演示宣称为真实五 Agent 运行结果。
- 不在本次选择具体 AgentScope Python、Nacos Client、缓存或模型供应商版本；这些只在相应本地工作流获批并建立实际 Change 后实测锁定。

## 验收标准

- AC-001：项目文档明确固定五 Agent：Supervisor、XHS/景点推荐、Route、Itinerary、Budget；不存在“没有证据时不拆多 Agent”的活动规则。
- AC-002：`.harness/constitution.md` 与 `.harness/PROJECT_STATE.md` 已删除，且有效内容已映射到其他 Harness 文件，没有活动链接指向已删文件。
- AC-003：`.harness` 具备 Owner、Rules、六个开发 Skills、Wiki、Changes、架构决策、运行时可靠性、模板和路线图；开发 Skills 与运行时 Skills 明确分离。
- AC-004：六阶段状态机、每阶段输入/输出/Gate、失败回退和人类审批点在 Owner、开发流程、Skills、Changes 中一致。
- AC-005（已被替代）：当时建立了参考结果映射路线图；当前由本地工作流路线图替代，不再预编号或复制原依赖。
- AC-006：主大纲覆盖原始 TXT 的五部分，五 Agent、分布式架构、PlanNotebook、Hook、Skills、A2A/Nacos、MCP 和人工介入均为主线内容。
- AC-007：Vue 前端工程具备 Router、Pinia、Models、Services、模块化页面与 Mock 状态机，可独立构建并展示现有效果图对应的用户流程。
- AC-008：前端在 375、768、1440 三个视口无阻断性横向溢出，核心流程、HITL、证据、局部重规划和五 Agent 状态可见。
- AC-009：项目 Markdown 相对链接、Skill frontmatter、前端类型检查与生产构建通过；未运行项与原因有收据。

## 风险与约束

- 用户原始 TXT 优先于先前由 Agent 推导的“单 Agent 优先”原则。
- 参考项目文档中的 Java 版本、Maven 命令和已实现状态不得迁移为 Python 项目事实。
- A2A/Nacos 是目标架构，但具体 Python SDK 和版本必须在实战 Change 中通过官方资料和最小 Spike 证实。
- 移除重复文件前必须先完成引用扫描和内容迁移；删除后再次执行链接检查。

## 待确认问题

无阻断项。前端采用 Vue 3 + Vite + TypeScript + Pinia + vue-router，与用户提供的参考工程一致；组件库暂不引入，避免许可证和无必要依赖问题。
