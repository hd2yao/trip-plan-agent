# 自主旅游规划实战大纲 V3 Spec

状态：approved-for-documentation  
日期：2026-08-20  
发起人：用户  
主要产物：`AgentScope自主规划实战大纲.md`

## 背景和目标

项目已经完成项目级 AGENTS、Owner、Rules、六个开发 Skills、Wiki/ADR、Change 模板与前端设计基线。现需重新以原始 `AgentScope 自主规划实战.txt` 为产品事实，以当前 SDD、TDD 和 Harness 为工程方法，生成一份能驱动后续完整 Change Backlog 和逐张实战的大纲。

## 范围

- 重写根目录 `AgentScope自主规划实战大纲.md`。
- 固定 Supervisor、XHS Analysis、Route、Itinerary、Budget 五 Agent 产品边界。
- 将 TXT 的五条主线系统化为产品轴、Agent 运行轴、工程治理轴和前端体验轴。
- 明确 `LW -> C-NNN -> T-NN` 三层规划模型。
- 明确下一阶段必须一次性生成覆盖全项目的本地 Change Backlog、依赖 DAG、关键路径和阶段门。
- 为每个未来 Change 定义统一的 SDD/TDD/Harness 实战章节结构。
- 保留已确定的小红书风格 Vue 前端、HITL、响应式和视觉验收主线。

## 非目标

- 本次不生成 Python 业务代码。
- 本次不建立完整 `C-NNN-*` 目录；该产物由大纲评审后的下一阶段产生。
- 不复制 Java 参考项目的 Change 数量、标题、编号、依赖或完成状态。
- 不保留 Spring AI、Maven、Spring Boot 等 Java 实现路线。
- 不把 ReMe/RAG、自动发布、预订、支付或其他 TXT 未给定能力默认纳入当前路线。
- 不修改当前前端代码或设计资产。

## 验收标准

- AC-001：TXT 中的所有主题都能在大纲覆盖矩阵中找到明确落点。
- AC-002：五个运行时 Agent 从大纲开始到综合验收始终固定，Owner Agent 与 SupervisorAgent 严格分离。
- AC-003：大纲完整描述 SDD 规格、TDD 小循环和 Harness 六阶段流水线，并且不绕过人工批准门。
- AC-004：大纲明确 LW 是能力分组、Change 是实际交付单元、Task 是实现单元，三者不混用。
- AC-005：大纲要求实战前一次生成全量本地 Change Backlog 和无环 DAG，不再采用“只创建当前一张 Change”的叙事。
- AC-006：大纲为后续每张 Change 规定统一实战模板，覆盖分析、批准、Red/Green/Refactor、测试、评审、CI、验证和收敛。
- AC-007：小红书风格前端、REST/SSE、HITL、分日行程、地图、预算、证据和局部重规划作为主线内容保留。
- AC-008：当前未实现的 Python/AgentScope、A2A/Nacos、MCP、真实数据源和后端能力不得被写成已完成事实。

## 约束和假设

- 产品事实优先级：用户当前指令 > 原始 TXT > 当前 Harness > Wiki/ADR > 历史大纲。
- Python + AgentScope 是既定技术方向；精确版本只能在对应 Change 中查证和锁定。
- 全量 Change Backlog 要求方向完整，不要求在远期 Change 中伪造尚无证据的低层实现细节。
- 未来 Change 可在执行前重新分析和细化，但不得静默改写已完成 Change 的历史。

## 待确认问题

无阻断问题。实际 Change 数量、编号和具体依赖由下一阶段从本大纲推导，不在本次预设。
