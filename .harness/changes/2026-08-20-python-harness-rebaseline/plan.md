# Python Harness 基线重构方案

## 推荐方案

保留当前 `.harness` 顶层结构，删除重复的 Constitution/Project State 入口，把长期原则归并到 Rules，把当前实施状态归并到 Changes Roadmap。参考项目中更成熟的 `C-NNN` 状态机、Roadmap、ADR 和运行可靠性作为 Python 版本的结构基线；当前更成熟的来源证据、安全、评测和前端 Design Lock 继续保留。

## 架构和数据流

```text
AGENTS.md（项目入口/优先级/路由）
  -> agents/owner.md（总编排）
  -> rules/（长期约束）
  -> skills/（六阶段动作）
  -> wiki/（五 Agent 业务、接口、数据、ADR）
  -> changes/ROADMAP.md + C-NNN（状态、依赖、证据）
```

运行时目标：

```text
用户 -> SupervisorAgent
       -> XHSAnalysisAgent
       -> RouteAgent
       -> ItineraryAgent
       -> BudgetAgent
       -> OutputQualityGate -> HITL -> 前端
```

## 变更批次

1. 规格与映射：建立本变更包，固化原始 TXT 和参考项目证据。
2. Harness 核心：重写入口、Owner、Rules、Changes、ADR、Wiki 和 Skills。
3. 文档收敛：删除 Constitution/Project State，修订大纲和所有链接。
4. 前端工程：建立 Vue 工程、模块、Mock 状态机和设计映射。
5. 验证：结构、链接、Skill、类型、构建、真实浏览器和收敛检查。

## 验证

- 文件树、活动引用和五 Agent 关键词探针。
- 六个 Skill 目录、frontmatter 和状态机一致性检查。
- Markdown 相对链接检查。
- 大纲章节连续性和原始 TXT 覆盖探针。
- `npm install`、类型检查、生产构建。
- 375/768/1440 浏览器流程和横向溢出检查。

## 风险和回滚

- 当前目录不是 Git 仓库，不能依赖 Git 恢复；因此删除动作放在内容迁移和引用检查之后，并在本变更收据中记录迁移目标。
- 若前端工程验证失败，不回退 Harness；前端作为独立批次修复。
- 若某条参考约束与 Python 生态不兼容，只保留被本地需求证明的合同目标；具体实现进入相应本地工作流的实际 Change 实测，不伪造版本和命令。
