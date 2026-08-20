# Harness 核心对齐审计

日期：2026-08-20  
参考范围：`huazai-trip-plan` 的初始 Harness（Owner、Rules、六个 Skills、Wiki、Changes 模板）；不以其后续路线图为对齐标准。

## 对齐矩阵

| Harness 层 | 参考机制 | 本地证据 | 结论 |
|---|---|---|---|
| Owner | 总编排、按序调度六个 Skills、守 Gate、按需加载、人类审批 | `agents/owner.md` 定义相同六阶段、权限、回退、上下文加载和完成输出 | 对齐；本地额外分离开发 Owner 与运行时 Supervisor |
| Rules | SDD+TDD、工程结构、编码、开发流程、运行可靠性 | 本地 8 个 Rules 覆盖相同五类，并增加 Agent 安全、测试评测、来源合规 | 对齐并增强；Python 命令和结构有意不同 |
| Skills | request → coding → unit test → review → CI → deploy verify | 六个同名 Skill，进入条件、输出 Gate、状态推进和失败回退完整 | 对齐；本地输出更强调证据、权限和五 Agent 架构测试 |
| Changes | `C-NNN`、`change/review/verify`、断点状态机 | `_TEMPLATE` 与 `changes/README.md` 具备相同文件职责和状态机 | 对齐；复杂变更可额外使用 spec/plan/tasks/执行契约 |
| Wiki/ADR | 业务、接口、数据、架构决策作为长期事实 | 本地四类 Wiki 完整，另有前端 Design Lock | 对齐并增强 |

## 唯一需要修正的机制耦合

本地 `request-analysis` 曾写成“从 Roadmap 分配 C-NNN”，使路线图可以提前预占 Change 编号。这不是 Harness 必需能力，也把参考项目的计划结果错误固化为本地事实。

修正后：

- Roadmap 只给本地工作流候选和依赖。
- `request-analysis` 在用户选定工作流后扫描实际 Change 目录，即时分配编号。
- Change 仍然使用 `C-NNN`、六阶段状态和三类收据，Harness 核心不变。

## 不复制的参考结果

- 不复制参考路线图的任务数、编号、标题、依赖或完成顺序。
- 不把 Java/Spring/Maven 的版本和命令带入 Python 项目。
- 不把参考仓库后续章节的完成状态当成本地实现证据。
- 不因参考项目使用某组件，就自动把它加入本地当前工作流。

## 审计结论

Harness 核心已具备独立生成本地路线图的条件。删除旧路线图不会削弱 Owner、Rules、Skills、Change 状态机或 Wiki 事实层；反而恢复了“机制生成计划、计划不反向定义机制”的正确关系。
