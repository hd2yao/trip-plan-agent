# 本地路线图再生成评审

状态：pass  
日期：2026-08-20

## 结论

未发现阻断问题。参考 Harness 与本地 Harness 在 Owner、Rules、六阶段 Skills、Changes 状态机和 Wiki/ADR 五层机制上已经对齐；本地的额外安全、数据合规、评测和前端规范属于增强，不影响核心兼容。

此前问题属于“产物复制”，不是“Harness 缺失”：预先把参考项目后续产生的任务清单、编号和依赖映射为本地路线图，导致路线图结果反向固化需求。本轮已删除该结果，并修正了 `request-analysis` 从 Roadmap 分配编号的耦合。

## 聚焦评审

| 检查 | 结果 | 证据 |
|---|---|---|
| 机制对齐 | pass | 六个 Skill 名称相同；本地 8 Rules 覆盖参考 5 Rules；三类 Change 模板和六阶段状态一致 |
| 路线图独立 | pass | 新路线图只使用 LW-01～LW-09，不包含旧 Change ID、旧标题或旧依赖 |
| 本地来源 | pass | 每个工作流可追溯到原始 TXT、Wiki、前端合同或 Harness Rule |
| 结果导向 | pass | 首项是五 Agent 可执行纵切，不是把基础设施按参考顺序逐项搭建 |
| Change 分配 | pass | 用户选定 LW 后才扫描实际 `C-*` 目录即时编号；当前无预建 Change 目录 |
| 范围 | pass | 未修改 Python/AgentScope/后端代码，未连接任何外部服务 |

## 有意调整

- ReMe/RAG 不在原始 TXT 和当前用户旅程中，因此退出当前路线图；未来只有明确需求时再评估。
- Redis 不再作为预置基础设施；缓存/持久化只在实际需求和数据合同证明后选择。
- 导出/分享没有当前用户要求，不占用当前工作流。

## 剩余边界

- LW-01 只是 `ready-for-analysis`，尚未创建正式 Change，也未授权编码。
- AgentScope 精确版本、Python SDK、Nacos 连接方式和地图 MCP 供应方仍需在对应实际 Change 中查官方资料并验证。
- 当前目录不是 Git 仓库，无 commit/branch/PR 证据。
