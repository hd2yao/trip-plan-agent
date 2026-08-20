# Trip Plan Agent 本地实施路线图

状态：本项目当前实施导航  
生成日期：2026-08-20  
生成依据：原始 TXT、本地 Harness/Wiki、前端 Design Lock、现有文件与验证证据

## 1. 路线图边界

本文件不是预先批准的 Change 清单，也不批量占用 `C-NNN` 编号。它只描述本项目下一阶段可能推进的用户结果、依赖与验证门。

- `LW-NN` 是 Local Workstream（本地工作流）标识，不是 Change ID。
- 用户选择并批准某个工作流进入 `analyzing` 后，`request-analysis` 才扫描现有 `C-*` 目录，分配下一个未使用的 `C-NNN`。
- 一个工作流可以按风险拆成多个 Change；多个紧密且可一次验收的工作流也可以由同一 Change 覆盖。拆分结果由当次 Spec 决定。
- 参考项目只用于校验 Harness 机制，不决定本文件的数量、顺序、标题或依赖。

## 2. 当前事实

### 已实现并有证据

- 项目级 AGENTS、Owner、Rules、六个开发 Skills、Wiki/ADR、Change 模板和验证机制。
- 原始静态 HTML 交互原型，以及 Vue 3 + Router + Pinia 的模块化 Mock 前端。
- 需求入口、五 Agent 状态、HITL、分日行程、模拟地图/证据、预算与局部重规划的浏览器演示。

### 尚未实现

- Python 包、AgentScope 运行时、五个真实业务 Agent、运行时 Skills、PlanNotebook、Hook。
- A2A 传输、Nacos 注册发现、地图 MCP、LLM、真实内容/地图数据源。
- 后端 REST/SSE、持久化、Golden Cases、运行时可观测和部署环境。

因此，当前最小目标不是先搭建一组孤立基础设施，而是建立一条可执行、可测试、同时保留五 Agent 边界的纵向链路。

## 3. 本地来源到工作流的推导

| 本地来源 | 已确定目标 | 路线图落点 |
|---|---|---|
| 原始 TXT 第一、二部分 | 固定五 Agent、Supervisor 分解与分发、PlanNotebook、Hook | LW-01、LW-06 |
| 原始 TXT 第三、四部分 | Skills 标准、装载、渐进加载、有限预算、汇总 | LW-02、LW-05 |
| 原始 TXT 第五部分 | A2A、Nacos、地图 MCP、人工修改计划 | LW-04、LW-06、LW-08 |
| 业务/接口/数据 Wiki | Requirement、Evidence、TripPlan、A2A 信封、状态所有权 | LW-01、LW-03～LW-06 |
| 前端 Design Lock 与 Vue Mock | REST/SSE 消费边界、HITL、时间线、证据和版本状态 | LW-07 |
| Harness 质量与可靠性 Rules | SDD/TDD、Golden Cases、故障、成本、可观测、部署验证 | 贯穿全部工作流，并在 LW-09 收敛 |

## 4. 结果导向工作流

| 工作流 | 用户可见结果 | 主要范围 | 进入条件 | 验收证据 | 状态 |
|---|---|---|---|---|---|
| LW-01 五 Agent 可执行纵切 | 一条合成旅行需求能触发 Supervisor 与四个专业 Agent 边界，并返回可追踪的合成计划 | Python/AgentScope 版本 Spike、工程入口、最小 Schema、五个 Agent Card、内存消息端口、测试入口 | Harness 基线完成 | 五 Agent 均参与；计划 Schema 合法；无外部凭据的 smoke + 架构测试通过 | ready-for-analysis |
| LW-02 运行时 Skills 渐进加载 | 每个 Agent 只装载当前任务需要的旅游 Skills，能力、权限和预算可追踪 | Skill 文件标准、注册表、能力发现、按需加载、有限预算、汇总表格 | LW-01 合同稳定 | Skill 合同测试；越权 Skill 被拒绝；上下文/调用预算可观测 | waiting |
| LW-03 可信灵感与景点证据 | 用户能看到为何推荐某地点、来源类型、获取时间和待核实项 | XHS Analysis、授权来源适配口、Evidence 归一化、候选排序、内容合规、fake adapter | LW-01、LW-02 | 合成/获授权样例；无来源断言为 0；冲突和过期证据不被静默采用 | waiting |
| LW-04 走得通的路线与地图能力 | 每个地点顺序、交通方式和时间估算都可验证或明确降级 | Route Agent、地图 Tool/MCP 合同、地理编码、路线候选、超时/限流/估算降级 | LW-01、LW-02 | fake MCP 契约测试；不可达/超时/限流场景；真实接入需单独授权 | waiting |
| LW-05 排得下且算得清的行程 | 分日时间线满足路线、开放时间、缓冲和预算硬约束 | Itinerary + Budget、确定性时间/金额校验、有限预算 Skill、备选方案、质量门 | LW-03、LW-04 | 跨午夜/闭馆/超预算/低步行 Golden Cases；硬冲突无静默通过 | waiting |
| LW-06 可接管的 Supervisor 自主规划 | Supervisor 能建立计划、分发、处理部分失败，并在关键冲突处暂停让用户决定 | PlanNotebook、Hook、任务状态、聚合、取消/恢复、HITL、局部重规划与版本 | LW-01、LW-05 | 中断恢复、重复任务、专业 Agent 失败、修改计划和只重算受影响范围的 E2E | waiting |
| LW-07 前后端真实规划闭环 | 当前 Vue Mock 改为消费真实结构化状态，用户完成提交、进度、决定、结果和重规划 | REST/SSE、错误信封、断线恢复、Pinia Service 适配、现有四路由联调 | LW-06 | 浏览器 E2E；SSE 重连不重复任务；Mock/real adapter 合同一致；375/768/1440 验收 | waiting |
| LW-08 A2A + Nacos 分布式协作 | 五个 Agent 可跨进程注册、发现、调用和降级，界面体验保持一致 | A2A transport、Nacos 注册发现、健康、幂等、超时、取消、版本兼容和故障恢复 | LW-06 的本地合同稳定 | 跨进程契约测试；注册中心/单 Agent 故障演练；无重复副作用和孤儿任务 | waiting |
| LW-09 发布级质量与运行证据 | 项目能用一致门禁说明“为什么可以发布或为什么被阻断” | Golden/对抗评测、全链路 trace、Token/费用、容量、告警、隐私删除、部署与回滚演练 | LW-07、LW-08 | 六阶段流水线全绿；发布评分卡；容量/故障/回滚收据；P0/P1 为 0 | waiting |

## 5. 本地依赖图

此图由上述本地用户结果推导，不映射参考项目的 Change 编号：

```text
LW-01 五 Agent 可执行纵切
  └─> LW-02 Skills 渐进加载
        ├─> LW-03 可信景点证据 ─┐
        └─> LW-04 路线与地图 ───┴─> LW-05 行程与预算

LW-01 + LW-05
  └─> LW-06 Supervisor / PlanNotebook / Hook / HITL
        ├─> LW-07 REST/SSE + Vue 真实闭环 ─┐
        └─> LW-08 A2A + Nacos 分布式协作 ──┴─> LW-09 发布级质量
```

依赖表示“进入完整工作流前必须稳定的合同”，不禁止同一 Change 做最小 Spike。例如 LW-01 可以用内存端口验证 A2A 信封，但不能据此宣称 LW-08 已完成。

## 6. 下一步选择协议

当前唯一 `ready-for-analysis` 的工作流是 LW-01。它尚未获得实现批准，也不是 Change。

当用户决定开始实战时，Owner 执行：

1. 读取 LW-01、本地 Wiki、工程 Rules 和实际环境。
2. 用 `request-analysis` 调研 AgentScope 官方版本与最小能力，形成可评审规格。
3. 扫描 `.harness/changes/C-*`，即时分配下一个未使用的 `C-NNN`。
4. 创建该 Change 的 `change.md/review.md/verify.md`；必要时增加 plan/tasks/execution-contract。
5. 用户批准后才从 `analyzing` 进入 `coding`。

## 7. 状态规则

- `ready-for-analysis`：依赖满足，可以创建 Spec，但不代表允许编码。
- `waiting`：上游完整合同尚未通过；允许只读调研，不得声称实现。
- 实际执行状态只写入对应 `C-NNN/change.md`：

```text
draft -> analyzing -> coding -> testing -> reviewing -> ci -> verifying -> done
```
