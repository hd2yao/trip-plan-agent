# 变更追踪目录

本目录是项目增量变更的唯一入口，记录需求、任务、状态、评审、验证、规则、Skills、Wiki、ADR 和重要工程行为的演进。

## 当前入口

- `ROADMAP.md`：由本地 TXT、Wiki、代码与验证事实生成的 `LW-NN` 工作流、依赖和状态导航；不预占 Change ID。
- `C-NNN-<slug>/change.md`：该变更的规格真相源。
- `_TEMPLATE/`：新 Change、评审和验证模板。
- `YYYY-MM-DD-<slug>/`：此前已完成的治理/设计历史记录，保留但不作为新 Change 命名规范。
- [2026-08-20 本地路线图再生成](2026-08-20-local-roadmap-regeneration/verify.md)：当前 Harness 对齐、本地路线图和即时 Change 编号的基线收据。
- [2026-08-20 Python Harness 基线重构](2026-08-20-python-harness-rebaseline/verify.md)：五 Agent/Harness/大纲/Vue Mock 的历史基线，其中参考结果映射路线图已被替代。

## 文件命名

```text
C-NNN-<slug>/
├── change.md
├── review.md
├── verify.md
├── plan.md                 # 中大型或高风险变更可选
├── tasks.md                # 中大型或高风险变更可选
└── execution-contract.md   # 中大型或高风险变更可选
```

编号全局递增且不复用；slug 使用 kebab-case。纯文档也要有规格和验证，但可以在 Change 中声明不适用编译、测试或部署阶段。

编号在用户选定 Roadmap 工作流、`request-analysis` 开始 analyzing 时，通过扫描已有 `C-*` 目录即时分配；不得从参考路线图复制或批量占号。

## 每条记录至少包含

- 变更目标。
- 原因和触发证据。
- 影响范围与明确非目标。
- 编号 AC、至少三类边界、契约影响和测试策略。
- 关联 ADR、任务和依赖 Change。
- 修改文件。
- 兼容性、风险和回退方式。
- 实际验证结果。
- 状态：`draft -> analyzing -> coding -> testing -> reviewing -> ci -> verifying -> done`，或带恢复条件的 `blocked`。

## 规则

- 不复制完整 diff、日志、Prompt 或聊天记录。
- 不记录 secrets、Cookie、token、密码和 `.env` 值。
- `analyzing -> coding` 默认需要人类批准或当前请求明确授权。
- 规则或 Skill 改动不得静默改变已批准产品验收。
- 被替代记录保留，并链接 `superseded-by`；不重写历史。
- commit message 在 Git 初始化后必须包含对应 `C-NNN`。
