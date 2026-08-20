# 大纲图与前端交互方案执行契约

状态：completed  
日期：2026-08-20

## Intent Lock

- 本次只解决“如何看懂项目大纲”和“最终前端是什么、如何触发”两个设计问题。

## Scope Fence

- 范围内：Markdown 图表、信息架构、交互状态、触发规则、Skill/Tool 映射、MVP 边界。
- 范围外：任何业务代码、框架选型落地、API 实现、外部系统接入和生产操作。

## Approved Behavior

- 必须保持单 Agent MVP 优先。
- 必须保持开发 Harness Skills 与产品运行时 Skills 分离。
- 必须把硬约束、来源冲突、权限和外部写操作放入可见门禁。
- 明确不改变现有业务、接口和数据 Wiki 的权威状态。

## Design Constraints

- 架构约束：UI 依赖结构化应用状态，不直接耦合 AgentScope 内部推理过程。
- 接口约束：事件名仅作为交互语义示例，不视为 v1 API。
- 数据约束：外部事实展示来源、获取时间和不确定性；敏感限制默认不长期展示或保存。
- 权限约束：MVP 只读，不包含发帖、预订、支付和账号操作。

## Task Batches

- Batch 1：建立 Spec、章节/里程碑映射和双流水线图。
- Batch 2：建立前端信息架构、线框、状态机和触发矩阵。
- Batch 3：验证覆盖、链接、边界并更新项目状态。

## Test Obligations

- 必须验证：AC-001 至 AC-009 均有任务和文档证据。
- 边界情况：信息不足、来源冲突、硬约束冲突、工具失败、超预算、取消和恢复。
- 回归敏感区域：不得修改现有大纲、宪法、规则、Skills 和 Wiki 内容。

## Review Gates

- 编写前：读取项目级 AGENTS、constitution、PROJECT_STATE、Owner、request-analysis、相关规则和 Wiki。
- 编写中：每个页面元素必须能回到业务对象、状态或用户任务。
- 编写后：检查大纲覆盖、触发闭环、安全边界、相对链接和代码文件数量。

## Rewind Triggers

- 目标扩展为真实 UI 实现时，回到新的 UI 实现 Spec。
- 要求确定 API、数据库或外部来源时，回到相应接口/数据 Spec。
- 要求加入发布、预订、支付或小红书写操作时，暂停并重新评审权限、合规和两阶段确认。

