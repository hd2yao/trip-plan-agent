---
name: request-analysis
description: 将 Trip Plan Agent 的新需求、范围或验收变化整理为 C-NNN 变更卡；适用于六阶段流水线的 analyzing 阶段，不用于直接编码。
---

# 需求分析 Skill

## 目标

把用户意图转化为边界清晰、可验收、可交给实现阶段的增量规格，并只询问真正阻断执行的高影响问题。

## 必读

1. 根目录 `AGENTS.md` 与原始 `AgentScope 自主规划实战.txt`
2. `.harness/changes/ROADMAP.md` 中用户选定的本地工作流与相关历史 Change
3. `.harness/agents/owner.md`
4. `.harness/rules/SDD与Harness Engineering约束规范.md` 与 `开发流程规范.md`
5. 涉及业务、接口、数据或架构时读取 `.harness/wiki/` 对应文件

## 工作流

1. **选择工作流与现状核对**：确认用户选择的 `LW-NN` 本地工作流，查找已有 Change、ADR、实现、测试和同主题 Skill；不得凭聊天记忆重建项目事实。
2. **即时分配 Change ID**：扫描 `.harness/changes/C-*` 的实际目录，分配下一个未使用的 `C-NNN`；Roadmap 工作流 ID 不是 Change ID，不批量预占编号。
3. **需求检查点**：提炼用户、问题、期望结果、范围、非目标、约束和成功证据。
4. **高影响澄清**：只对会改变产品、接口、数据、权限、安全、成本或不可逆结果的问题询问用户；低影响项写为明确假设。
5. **五 Agent 映射**：确认变更属于 Supervisor、XHS、Route、Itinerary、Budget、公共基座或横切能力；固定架构不等于一次性扩大当前 Change。
6. **验收设计**：使用 `AC-xxx` 编号，描述可观察行为、失败路径和验证方式。
7. **风险建模**：覆盖数据来源、平台合规、模型幻觉、工具失败、成本、隐私和人工接管。
8. **一致性检查**：确认范围与非目标互斥、验收可测试、待确认问题没有阻断实现。

## 交付物

每个实质需求至少生成：

```text
.harness/changes/C-NNN-<slug>/
├── change.md
├── review.md
└── verify.md
```

中大型或高风险变更增加 `plan.md`、`tasks.md`、`execution-contract.md`。`change.md` 使用 `status: analyzing`，包含 AC、至少三类边界、非目标、非功能需求、设计约束、REST/A2A/MCP/数据影响、测试策略和任务 DAG。

## 停止条件

- `change.md` 可由用户直接评审，并记录来源工作流；Roadmap 只同步导航状态，不复制完整规格。
- 所有验收标准有验证方式。
- 没有未处理的高影响阻断项。
- 当前没有实现授权时停在 `analyzing`，不创建代码。
