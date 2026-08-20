# 本地路线图再生成 Spec

状态：completed  
日期：2026-08-20  
replaces：此前从参考项目结果映射出的预编号实施清单与依赖图

## 背景与目标

本项目应学习参考项目的 Harness 生成机制，而不是复制参考项目在其业务、技术栈和迭代历史下产生的路线图结果。本变更先验证本地 Harness 的角色、规则、六阶段 Skills、Change 状态机和事实层是否已经对齐；确认对齐后，删除预先映射的十六项 Change 与依赖图，再由本地 Harness 读取原始 TXT、Wiki、前端合同、当前文件和真实验证状态，生成独立路线图。

## 第一性原理结论

- Harness 是生成路线图的约束系统；路线图是一次可替换的计划产物。
- `C-NNN` 是实际 Change 的追踪 ID，不应在尚未完成需求分析时被批量预占。
- 路线图应先表达用户结果和验证门，再由 `request-analysis` 在某个工作流被批准时即时建立 Change。
- 参考项目只用于验证 Harness 的完整性，不决定本项目的任务数量、顺序、编号或依赖。

## 范围

- 输出参考 Harness 与本地 Harness 的逐层对齐审计。
- 删除活动文档中由参考结果映射来的预编号路线图及依赖。
- 修正 `request-analysis` 的 Change 编号分配方式。
- 根据本地产品来源、设计合同和真实实现状态生成 5–10 个结果导向工作流。
- 同步主大纲、ADR、数据 Wiki、前端说明和 Changes 导航中的路线图引用。
- 将此前错误引入路线图的重构记录标记为已被本变更部分替代。

## 非目标

- 不实现任何 Python、AgentScope、A2A、Nacos、MCP、LLM 或后端 API。
- 不修改固定五 Agent、六阶段 Skills 或 `change/review/verify` Change 机制。
- 不为新路线图预先创建多个空 Change 目录。
- 不复制参考仓库的路线图编号、任务标题、数量或依赖结构。

## 验收标准

- AC-001：对齐审计覆盖 Owner、Rules、Skills、Changes、Wiki/ADR 五层，并区分“机制对齐”与“结果复制”。
- AC-002：活动路线图不再包含此前预置的十六项 Change、对应编号表或原依赖图。
- AC-003：新路线图包含 5–10 个从本地事实推导的工作流；每项都有来源、用户结果、范围和验收证据。
- AC-004：新路线图使用工作流 ID 而非 Change ID；只有工作流获批进入 analyzing 后才即时分配下一个 `C-NNN`。
- AC-005：主大纲、ADR、数据 Wiki、前端说明和 Harness 导航不再把实现决定绑定到被删除的预编号 Change。
- AC-006：项目 Markdown 相对链接、六个 Skill frontmatter 和路线图本地来源探针通过。

## 边界

- 历史 AC 编号不是路线图 Change ID，不在删除范围。
- 历史文档可以说明曾发生错误映射，但不得继续把旧清单作为当前实施入口。
- 固定五 Agent 与 A2A/Nacos/MCP/HITL 仍来自原始 TXT，不因删除旧路线图变为可选。

## 验证策略

- 对比参考和本地 `.harness` 文件树、Owner、开发流程、六个 Skills、模板与 Wiki。
- 扫描活动文档中的旧 Change ID 和原依赖标题。
- 检查新路线图每个工作流的本地来源、验收证据和依赖无环性。
- 运行 Markdown 相对链接和 Skill frontmatter 校验。
