# Harness 归并与实战大纲重构 Plan

## 推荐方案

使用 `.harness` 单一治理树：宪法和项目状态位于 `.harness` 根部，操作规范位于 `rules/`，增量 Spec 位于 `changes/<slug>/`。大纲以学习依赖和实现门禁重新排序，而不是照搬原 txt 的章节顺序。

## 第一性原理评审

- 真实目标：让后续 Agent 能稳定开发一个可验证的旅游规划项目。
- 最小结果：唯一治理入口 + 能指导端到端实现的课程大纲。
- 可推迟内容：分布式、Nacos、A2A、多 Agent 和生产部署。
- 必须前置内容：需求合同、数据合规、结构化接口、Golden Cases、单 Agent MVP。

## 变更文件

- `AGENTS.md`
- `.harness/constitution.md`
- `.harness/PROJECT_STATE.md`
- `.harness/README.md`
- `.harness/rules/SDD与Harness Engineering约束规范.md`
- `.harness/rules/工程结构.md`
- `.harness/skills/*/SKILL.md`
- `.harness/changes/`
- `AgentScope自主规划实战大纲.md`

## 验证

- 精确检查三个根级旧入口不存在。
- 扫描旧路径引用和 Markdown 断链。
- 复核 6 个项目 Skill 的 frontmatter 与新加载路径。
- 建立原 txt 条目到新大纲章节的覆盖矩阵。
- 检查大纲每个阶段的目标、产物、门禁和验收。

## 风险和回退

- 风险：路径迁移导致 Agent 加载失败。通过全目录引用扫描和链接检查防止。
- 风险：重构大纲时丢失原主题。通过覆盖矩阵防止。
- 回退：本目录未初始化 Git；若需恢复，只能依据变更记录人工反向迁移，因此在删除旧空目录前先验证新文件存在。

