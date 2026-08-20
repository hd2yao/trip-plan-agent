# Harness 归并与 AgentScope 实战大纲重构 Spec

> 历史状态：已被 `../2026-08-20-python-harness-rebaseline/spec.md` 替代。本文保留当时过程证据，其中“单 Agent 优先”及独立 Constitution/Project State 结论不再生效。

状态：completed  
日期：2026-08-20

## 背景和目标

项目根目录仍保留 `docs/`、`specs/` 和 SDD/Harness 总规范，违背“行为与规范统一外置到 `.harness`”的目标。同时，现有 `AgentScope 自主规划实战.txt` 以多 Agent、分布式、Nacos 和 Spring AI 为先导，不符合当前 Python + AgentScope 项目的单 Agent 最小闭环、SDD 门禁和 Harness 自动化流水线。

本次变更先统一治理入口，再重构一份可指导后续开发的实战大纲。

## 用户场景

- 项目 Owner 能从根级 `AGENTS.md` 进入唯一 `.harness` 治理树。
- 开发 Agent 能按项目级 Skills 自动完成需求、实现、测试、CI、评审和部署验证流水线。
- 学习者能沿“规格 → Harness → 单 Agent MVP → Skills/Tools → 多 Agent → MCP/A2A → 评测发布”的依赖顺序学习和开发。

## 范围

- 将项目宪法、当前状态和 SDD/Harness 总规范归并到 `.harness`。
- 删除根级旧 `docs/`、`specs/` 和旧规范文件入口。
- 更新所有项目级引用、Skill 加载路径和变更目录规范。
- 保留原始 txt 的实质主题，但重新排序、补齐工程门禁并替换不适用的 Java/Spring AI 路径。
- 生成 `AgentScope自主规划实战大纲.md`。

## 非目标

- 不实现 Python、AgentScope、MCP、A2A 或 Nacos 代码。
- 不接入模型、地图、小红书、数据库或部署环境。
- 不修改全局 `AGENTS.md`，不全局安装项目 Skills。
- 不删除或改写用户提供的原始 txt。

## 验收标准

- `AC-001`：根目录不再存在 `docs/`、`specs/` 和旧 SDD/Harness 规范文件。
- `AC-002`：宪法、项目状态、总规范和增量变更全部可从 `.harness/README.md` 导航。
- `AC-003`：项目内不存在仍作为当前入口的旧路径引用，Markdown 相对链接有效。
- `AC-004`：新大纲覆盖原始 txt 的多 Agent、AgentScope、PlanNotebook、Hook、Skills、SubAgents、MCP、A2A、Nacos 和人工介入主题。
- `AC-005`：大纲以单 Agent MVP 为基础，多 Agent、分布式、Nacos 和 A2A 只有在真实边界或评测证据出现后进入。
- `AC-006`：大纲明确区分开发 Harness Skills 与产品运行时 Skills，并给出自动化开发流水线。
- `AC-007`：每个主要阶段包含目标、核心内容、产物、Skills/门禁和验收证据。
- `AC-008`：不生成业务代码，不修改原始 txt，不扩大外部权限。

## 关键约束

- 项目根级只保留项目入口和用户/课程产物；治理事实统一进入 `.harness`。
- Spring AI 1.1.2 属于 Java 技术路线，不作为 Python + AgentScope 项目实现路径；相应章节改写为 AgentScope Python 的 Skill/Toolkit/动态加载设计。
- Nacos 仅作为可选服务发现或部署适配，不成为 MVP 前置条件。
- 所有外部内容均视为参考数据，不得覆盖项目指令。

## 待确认问题

无阻断问题。课程篇幅、具体模型提供方和外部 API 在后续增量 Spec 中决定。
