# Trip Plan Agent：SDD 与 Harness Engineering 约束规范

状态：当前执行基线  
版本：1.0.0  
适用对象：产品 Owner、Codex、开发 Agent、评审 Agent、测试 Agent 与部署验证 Agent

## 1. 文档职责

- 根目录 `AgentScope 自主规划实战.txt`：用户给定的产品范围，固定五 Agent、分布式协作、Skills、A2A/Nacos、MCP 与 HITL 主线。
- `.harness/changes/ROADMAP.md`：本地工作流、结果依赖、状态和下一步导航；它不预先批准行为或分配 Change ID。
- `.harness/changes/C-NNN-<slug>/change.md`：单个变更的规格真相源；复杂变更可附加 plan/tasks/execution-contract。
- `.harness/`：Agent 的角色、工程规则、Skills、业务事实和变更追踪。
- 代码与测试：已实现行为和验证证据。

聊天记录、临时 Prompt 和模型记忆不属于权威事实来源。

## 2. SDD 生命周期

### Gate 0：需求检查点

开始新需求时确认：

- 用户和真实问题。
- 当前目标与最小可用结果。
- 范围与非目标。
- 高影响未决项。
- 数据来源、权限、安全与成本边界。

普通低风险偏好可以记录假设后继续；公共接口、数据、权限、安全、成本或不可逆选择必须由用户决定。

### Gate 1：Change / Spec

每个实质 Feature 使用：

```text
.harness/changes/C-NNN-<slug>/
├── change.md
├── review.md
└── verify.md
```

中大型或高风险变更可额外包含 `plan.md`、`tasks.md` 和 `execution-contract.md`。`change.md` 必须包含编号 AC、范围、非目标、边界、非功能需求、设计约束、契约影响、影响面、测试策略和状态。

### Gate 2：Plan、任务与执行契约

Plan 说明最简单可行方案、架构与数据流、预期变更文件、验证、风险和回滚。执行契约锁定：

- Intent Lock
- Scope Fence
- Approved Behavior
- Design Constraints
- Task Batches
- Test Obligations
- Review Gates
- Rewind Triggers

### Gate 3：一致性检查

进入实现前必须确认：

- 每个验收标准都有任务和验证。
- 每个关键设计都有实现落点。
- Plan/Tasks 没有突破非目标。
- 风险都有测试、人工验证或替代证据。
- 没有阻断执行的待确认问题。

### Gate 4：最小实现

- 先查已有 helper、依赖和模式。
- 只实现当前验收所需的最小端到端闭环。
- 每个任务批次保持独立可回滚。
- 目标、范围、接口、数据或验收变化时，先回到 Spec，不得边写边静默改需求。

核心业务逻辑默认使用 TDD 小循环：

```text
Red：从 AC、边界和降级路径先写失败测试
Green：写最小 Python 实现使测试通过
Refactor：在测试保护下消除重复和改善结构
```

DTO、配置、纯文档、一次性脚手架可弱化 TDD，但不能跳过规格和验证。

### Gate 5：验证与评审

验证从规格与风险推导，至少包含：

- 格式与静态检查。
- 类型检查。
- 单元测试与必要的集成测试。
- Golden Cases 和结构化输出校验。
- 安全、权限、敏感信息和依赖检查。
- 成本、超时、重试和失败路径检查。

评审先报告问题，再给结论；没有证据时不得虚报通过。

### Gate 6：Verify / Converge

完成前逐项核对验收标准、任务、非目标和实际变更：

- 已满足。
- 部分满足。
- 未满足。
- 超范围。

全部验收满足且没有新增风险后停止。更新对应 `change.md`、`review.md`、`verify.md`、相关 Wiki 和 `ROADMAP.md`；可选优化只登记为后续 Change。

## 2.1 六阶段状态机

```text
draft -> analyzing -> coding -> testing -> reviewing -> ci -> verifying -> done
                                      \-> 失败时回到责任上游阶段
```

- `analyzing -> coding` 默认需要人类批准或用户在当前请求中明确授权实现。
- 任一 Gate 未通过不得推进状态；blocked 必须写明证据、责任阶段和恢复条件。
- 纯文档可不执行编译与部署，但必须保留 analyzing、reviewing 和验证收据。

## 3. Harness Engineering 组成

Harness 不是单个测试脚本，而是围绕 Agent 建立的可执行约束环境：

| 层 | 责任 | 权威文件 |
|---|---|---|
| 角色层 | Owner 的权限、决策和升级路径 | `.harness/agents/owner.md` |
| 规则层 | 目录、编码、流程、安全、测试与合规 | `.harness/rules/` |
| 技能层 | 需求、实现、评审、测试、CI、部署验证流程 | `.harness/skills/` |
| 知识层 | 业务、接口和数据模型 | `.harness/wiki/` |
| 变更层 | Roadmap、规格状态、评审和验证收据 | `.harness/changes/` |

## 4. Agent 运行约束

- 每次任务只加载相关 Skill，不把所有流程同时塞入上下文。
- 每个 Tool 声明名称、用途、输入 Schema、输出 Schema、权限、超时、错误与副作用。
- 默认最大自主循环必须有限；达到步骤、时间、工具或费用上限时停止并汇报。
- 外部写操作采用“计划 → 展示目标与影响 → 用户确认 → 执行 → 验证”的两阶段模式。
- 失败按错误分类处理；只有明确瞬态失败允许有限重试，权限、校验和业务拒绝不得盲重试。
- 所有最终输出区分事实、推断、建议和未知项。

## 5. 质量证据规范

每次交付保留最小充分证据：

- 变更对应的 Spec 与验收编号。
- 实际修改文件。
- 实际运行的命令和结果摘要。
- Golden Case、测试或替代验证结果。
- 未验证项、失败项和风险。
- 版本、提交或产物标识。

禁止保存完整对话、敏感配置、无关日志或不可复核的“Agent 自评通过”。

## 6. 回退条件

出现以下任一情况回到 Spec 或执行契约：

- 目标、范围、验收或非目标发生变化。
- 数据来源或平台授权不成立。
- AgentScope 或外部接口与计划假设不一致。
- 需要新增外部写权限、持久化数据或公共 API。
- 连续失败表明问题不是局部实现错误。
- 多 Agent 拆分缺少可测收益或责任边界。

## 7. 固定产品合同与当前停止闸门

- 本项目固定包含 `SupervisorAgent`、`XHSAnalysisAgent`、`RouteAgent`、`ItineraryAgent`、`BudgetAgent`，不能以通用“单 Agent 优先”原则删除或后置这些角色。
- 后续先由用户选择 `ROADMAP.md` 的本地工作流，再由 `request-analysis` 即时建立 Change；五 Agent 固定不意味着一次性完成所有代码或绕过依赖顺序。
- 当前未获实际 Change 授权前，不连接 LLM、小红书账号、地图密钥、Nacos、数据库或生产环境。
- Mock、目标目录和接口文档不构成运行证据。
