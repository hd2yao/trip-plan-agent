# 项目 Harness 基线初始化

状态：completed  
日期：2026-08-19

## 目标

在父级教程目录内建立一个事实、代码和 Agent 行为均相互独立的 `trip-plan-agent` 项目目录，并形成项目级 SDD 与 Harness Engineering 基线。

## 范围

- 项目级 `AGENTS.md`。
- 项目宪法和 SDD/Harness 总规范。
- Owner、六类工程规则、六个项目级 Skills。
- 初始业务、接口和数据模型 Wiki。
- 变更追踪入口。

## 非目标

- 不修改全局 `AGENTS.md`。
- 不全局安装 Skills。
- 不实现 Python 代码。
- 不接入 AgentScope、LLM、平台账号、数据库或部署环境。

## 影响文件

- `AGENTS.md`
- `.harness/constitution.md`（初始位置为根级 `specs/constitution.md`，已在 2026-08-20 归并）
- `.harness/rules/SDD与Harness Engineering约束规范.md`（初始位置为根级同名文件，已归并）
- `.harness/PROJECT_STATE.md`（初始位置为根级 `docs/PROJECT_STATE.md`，已归并）
- `.harness/**`

## 验证结果

- 截图要求的目录和文件均存在，并额外补充安全、测试和数据合规三类规则。
- 六个 `SKILL.md` 的目录名、YAML frontmatter、允许字段、描述长度和未完成占位符检查通过。
- 项目内 Markdown 相对链接检查通过。
- 父目录教程被明确排除为本项目事实来源。
- 未修改全局 `AGENTS.md`，未安装全局 Skill，未创建 Python、JavaScript 或 TypeScript 业务代码。
- 官方 `quick_validate.py` 因本机 Python 缺少 PyYAML 未启动；已读取校验器源码并使用 Ruby 执行等价检查，6/6 通过。

## 回退

当前目录为全新、未被其他项目引用的独立产物。若用户决定更名或放弃，可在确认精确目标后整体移动到新位置或移入可恢复的归档位置；本轮不自动删除。
