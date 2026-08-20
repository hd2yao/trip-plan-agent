# Python Harness 基线重构执行契约

## Intent Lock

- 修正先前偏离原始 TXT 的架构假设，使 Python 项目与既定五 Agent 产品框架及 Harness 核心闭环一致。

## Scope Fence

- 范围内：项目治理文档、大纲、项目级 Skills、业务 Wiki、静态/Mock Vue 前端。
- 范围外：Python 后端、真实 AgentScope/Nacos/MCP/LLM/数据源和生产部署。

## Approved Behavior

- 五 Agent 为固定目标架构。
- A2A/Nacos、MCP、PlanNotebook、Hook/HITL 是实战主线。
- 所有未实现能力必须明确标记 planned/analyzing，不得写成 done。
- 删除 Constitution/Project State 前先迁移有效内容。

## Design Constraints

- Harness 结构参考远端项目，但所有实现命令和技术说明改为 Python 语义。
- 六阶段流水线适用于实质代码交付；纯文档可裁剪部署，但必须留分析、评审和验证证据。
- 前端不直接调用 Agent，只消费 REST/SSE 或 Mock service。
- 不复制许可证不明参考代码和资产。

## Review Gates

- 实现前：原始 TXT 哈希一致，五 Agent 角色和迁移映射明确。
- 实现中：每批次扫描已删文件引用和“单 Agent 优先/可选 Nacos”等旧假设。
- 实现后：全部 AC 有结构或运行证据。

## Rewind Triggers

- 如果 TXT 与用户当前明确指令冲突，以用户当前明确指令为准并更新 Spec。
- 如果 Python AgentScope/Nacos 实际能力无法支持既定合同，回到对应 C-NNN Change 做技术 Spike，不在治理文档中编造替代 API。
- 如果参考前端许可证或依赖不明确，只保留结构借鉴，独立实现。
