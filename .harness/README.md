# Trip Plan Agent Harness

`.harness/` 是本项目开发 Agent 的外部行为驱动层，保存角色、规则、Skills、业务事实、架构决策、变更状态和验证证据；不保存 secrets、运行时凭据、完整聊天记录或产品实现代码。

## 当前基线

- 产品范围以根目录 `AgentScope 自主规划实战.txt` 为源：固定五 Agent，主管通过 PlanNotebook/Hook 分解与干预，子 Agent 负责内容/景点、路线、行程和预算，后续通过 A2A + Nacos 协同并挂载地图 MCP。
- 技术路线为 Python + AgentScope；具体依赖版本在用户选定本地工作流、生成实际 Change 后实测锁定。
- 当前已完成治理、Harness、大纲、设计资产、HTML 原型和 Vue Mock 前端；Python Agent、API、Nacos、MCP、LLM 与外部数据源尚未实现。
- 当前实施入口是 `changes/ROADMAP.md`，不得从目标目录图或参考项目推断本项目已实现状态。

## 目录结构

```text
.harness/
├── agents/
│   └── owner.md
├── rules/
│   ├── SDD与Harness Engineering约束规范.md
│   ├── 工程结构.md
│   ├── 编码规范.md
│   ├── 开发流程规范.md
│   ├── Agent运行与安全规范.md
│   ├── 测试评测与质量门禁.md
│   ├── 数据来源与合规规范.md
│   └── 运行时可靠性规范.md
├── skills/
│   ├── request-analysis/SKILL.md
│   ├── coding-skill/SKILL.md
│   ├── expert-reviewer/SKILL.md
│   ├── unit-test-write/SKILL.md
│   ├── unit-test-ci/SKILL.md
│   └── deploy-verify/SKILL.md
├── wiki/
│   ├── 业务模型.md
│   ├── 接口协议.md
│   ├── 数据模型.md
│   ├── 架构决策.md
│   └── 前端设计/
│       ├── README.md
│       ├── DESIGN.md
│       ├── PROMPTS.md
│       ├── VISUAL_ACCEPTANCE.md
│       ├── assets/
│       └── prototype/
│           ├── README.md
│           └── index.html
└── changes/
    ├── README.md
    ├── ROADMAP.md
    └── _TEMPLATE/
        ├── change.md
        ├── review.md
        └── verify.md
```

## 加载原则

- `AGENTS.md` 决定项目边界、优先级和路由。
- `owner.md` 是每个实质任务的总编排合同。
- `ROADMAP.md` 提供由本地事实生成的工作流、依赖和下一项可分析结果；不预先分配 Change ID。
- `rules/` 按改动类型加载；`skills/` 只加载当前阶段需要的入口。
- `wiki/` 是业务、接口、数据和架构决策的长期事实。
- `changes/C-NNN-<slug>/` 是单次变更的规格、状态和证据；历史日期式变更包保留为已完成记录。

## 唯一事实原则

- 原始产品范围：根目录 `AgentScope 自主规划实战.txt`。
- 当前状态和候选实施顺序：`.harness/changes/ROADMAP.md`；已批准行为与执行状态：对应 Change。
- 长期约束：`.harness/rules/`。
- Owner 权限和编排：`.harness/agents/owner.md`。
- 可复用开发动作：`.harness/skills/`。
- 领域、接口、数据和 ADR：`.harness/wiki/`。

如果同一内容出现在多个文件，应保留一个权威定义，其余文件只引用链接。

## 变更规则

- 修改 Rule、Skill、Wiki 或 ADR 时，必须在 Change 中记录原因、影响、兼容性和验证结果。
- 规则变化不能静默改变已批准 Change 的验收含义；目标、接口、数据或权限变化时先更新 Change。
- 项目级 Skills 保留在本目录，不写入全局 `AGENTS.md`，不安装到全局技能目录。
