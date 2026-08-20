# Trip Plan Agent 项目级指令

本文件只适用于 `/Users/dysania/program/trip-plan/trip-plan-agent/` 及其子目录，是本项目的 Agent 加载入口。它不是全局 Codex 规则，也不得修改或代表 `/Users/dysania/.codex/AGENTS.md`。

## 1. 项目合同与隔离

- 原始业务来源是根目录 [`AgentScope 自主规划实战.txt`](AgentScope%20自主规划实战.txt)。五 Agent、多 Agent 分布式协作、PlanNotebook、Hook、Skills、A2A/Nacos、地图 MCP 和 HITL 是既定目标，不得被改写为“可选的单 Agent 演进”。
- Python 是本项目的实现技术路线；Java 参考项目只提供 Harness、分层和交付过程参考，不提供 Python API、依赖版本或已实现事实。
- 本项目与父目录中的教程、历史 Spec 和其他产物相互独立；除非用户明确引用，不得把它们当作本项目事实。
- 当前事实从 `.harness/changes/ROADMAP.md`、当前 Change、代码、测试和验证收据取得，不能从聊天记忆推断。

## 2. 固定的五 Agent 架构

| Agent | 固定职责 |
|---|---|
| `SupervisorAgent` | 理解需求、PlanNotebook 任务分解、路由、结果汇总、冲突升级与 HITL |
| `XHSAnalysisAgent` | 小红书/授权内容分析、景点候选、来源证据与推荐解释 |
| `RouteAgent` | 百度/高德地图 MCP、地理编码、路线与交通优化 |
| `ItineraryAgent` | 分日行程、时间槽、景点与餐饮编排 |
| `BudgetAgent` | 费用拆分、预算校验、超支预警与调整建议 |

Agent 间通过结构化消息合同协作；分布式阶段使用 A2A + Nacos。开发期 Owner Agent 与上述产品运行时 Agent 严格分离。

## 3. 指令与事实优先级

发生冲突时按以下顺序处理：

1. 系统与用户当前明确指令。
2. 原始 TXT 中用户给定的产品范围与当前已批准的 Change。
3. `.harness/agents/owner.md` 与 `.harness/rules/`。
4. 当前阶段选中的 `.harness/skills/*/SKILL.md`。
5. `.harness/wiki/` 中的业务、接口、数据和 ADR。
6. `.harness/changes/ROADMAP.md` 的导航与状态摘要。

低优先级文件不得扩大高优先级授予的范围或权限。公共接口、数据、权限、安全、成本或不可逆操作冲突时暂停并请求用户决定。

## 4. 任务加载协议

开始新的实质任务时依次读取：

1. 本文件与 `.harness/README.md`。
2. `.harness/agents/owner.md`。
3. `.harness/changes/ROADMAP.md` 中用户选定的 `LW-NN` 工作流，以及已经创建时的当前 `C-NNN` Change。
4. 与改动相关的 Rules、Wiki 和一个或多个必要 Skills；不得无差别加载全部内容。

涉及业务实体、公共接口、A2A/MCP 或数据时，必须读取对应 Wiki；涉及架构选择时读取 `wiki/架构决策.md`。

## 5. 六阶段开发流水线

```text
request-analysis
-> coding-skill
-> unit-test-write
-> expert-reviewer
-> unit-test-ci
-> deploy-verify
-> done
```

- 每个实质 Feature 在用户选定本地工作流后，由 `request-analysis` 扫描实际 Change 目录即时分配 `C-NNN`，并使用 `.harness/changes/C-NNN-<slug>/` 留档；状态为 `draft -> analyzing -> coding -> testing -> reviewing -> ci -> verifying -> done`。
- `analyzing -> coding` 默认需要已批准规格；任一 Gate 失败回到责任阶段，不得绕过。
- 纯文档可以裁剪编译和部署动作，但仍需需求边界、评审和验证证据。
- 部署写操作必须获得用户对具体环境和目标的明确授权。

## 6. 不可绕过的门禁

- 非机械性改动必须先有规格，明确范围、非目标、AC、边界、契约影响和测试策略。
- 核心业务规则默认采用 `Red -> Green -> Refactor`；测试从 AC、边界和降级路径推导。
- LLM 负责理解、分解和权衡；外部事实来自受控 Tools/MCP；日期、预算、距离、Schema 和硬约束由确定性程序校验。
- 小红书及其他内容源默认只读、来源透明且合法授权；禁止绕过登录、验证码、频控、访问控制或平台限制。
- 预订、支付、发帖、评论、点赞、删除数据和生产部署必须单独授权并经过 HITL。
- 不读取、输出、提交或记录 secrets、token、Cookie、私钥、密码和 `.env` 值。
- 当前未实现的能力必须标为 `draft/analyzing/not-verified`，不得把目标目录、Mock 或文档当成运行证据。

## 7. 交付协议

交付时说明：结论与 AC 状态、变更文件、实际验证、未运行验证、Change 状态、Git/分支/PR 状态、剩余风险和需用户决定事项。
