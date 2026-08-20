# Harness 归并与实战大纲重构执行契约

## Intent Lock

- 只解决治理文件归并和 AgentScope 实战大纲重构。

## Scope Fence

- 范围内：项目内 Markdown、项目级 Skills 引用、原始 txt 的只读分析。
- 范围外：业务代码、依赖安装、外部服务、账号操作、全局 Codex 配置。

## Approved Behavior

- 必须保留原 txt，不覆盖用户输入。
- 必须删除三个根级旧入口，但先确认内容已迁移。
- 必须生成新的 Markdown 大纲。
- 明确不修改全局 `AGENTS.md`，不全局安装 Skills。

## Design Constraints

- `.harness` 是唯一治理树。
- `AGENTS.md` 只做项目入口和路由。
- 增量 Spec 使用 `.harness/changes/<slug>/`。
- 大纲采用 Python + AgentScope 技术路线。
- 多 Agent、MCP、A2A 和 Nacos 按演进条件引入。

## Test Obligations

- 根级旧入口为 0。
- 当前旧路径引用为 0。
- Markdown 断链为 0。
- 项目级 Skill 校验 6/6。
- 原始大纲实质主题覆盖率 100%。
- 业务代码文件新增为 0。

## Rewind Triggers

- 新路径导致 AGENTS 或 Skill 无法加载：回到路径设计。
- 原主题无法映射到新结构：回到大纲分层。
- 需要确定外部 API、模型、部署或账号权限：暂停并交由后续 Spec。

