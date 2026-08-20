---
name: coding-skill
description: 按已批准且状态为 coding 的 C-NNN 变更卡完成 TDD 小步 Python 实现；没有批准规格、只需评审或只需测试时不使用。
---

# 编码实现 Skill

## 进入条件

- 用户已授权实现。
- 当前 `change.md` 已批准且状态为 `coding`，必要的 Plan/Tasks/执行契约齐全。
- 任务编号、验收标准、范围文件和验证方式明确。

任一条件不满足时，使用 `request-analysis` 补齐，不直接编码。

## 必读

- 根目录 `AGENTS.md` 与原始 TXT
- `.harness/agents/owner.md`
- `.harness/rules/工程结构.md`
- `.harness/rules/编码规范.md`
- `.harness/rules/开发流程规范.md`
- `.harness/rules/Agent运行与安全规范.md`
- 当前 Change 与可选 Plan/Tasks/Execution Contract

## 工作流

1. 检查项目当前状态、已有 helper、依赖、测试入口、Git 状态和未知改动。
2. 复述当前批次的 Intent Lock、Scope Fence、映射 AC 和预期文件。
3. 从 AC、边界和降级路径先写失败测试（Red），再写最小实现（Green），最后在保护下重构。
4. 优先把业务规则放入 common/确定性校验器；五 Agent 只通过消息/A2A 端口协作，AgentScope 保持在适配/编排边界。
5. 每个 Tool 使用结构化合同、有限超时、错误分类和副作用声明。
6. 完成一个回滚单元后运行一次最快相关验证并做 focused diff review。
7. 目标、接口、数据、权限、安全或验收变化时停止编码，回到 Spec/Execution Contract。
8. 编码 Gate 通过后将状态推进为 `testing`；不得自行跳到 done。

## 实现边界

- 不修改无关文件，不覆盖未知改动。
- 不读取或输出 `.env` 和凭据。
- 不擅自增加外部网络调用、遥测、付费依赖或生产写操作。
- 不把实时事实、金额计算、时间冲突和权限决策交给 Prompt 独占。
- 不以“固定五 Agent”为由一次性实现当前 Change 范围外模块。

## 交付格式

报告：C-NNN、完成任务与 AC、Red/Green 证据、变更文件、最快验证、状态流转、Git 状态、剩余风险与回退说明。
