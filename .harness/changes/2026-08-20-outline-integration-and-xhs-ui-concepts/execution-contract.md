# 前端内容并入大纲与效果图执行契约

状态：completed  
日期：2026-08-20

## Intent Lock

- 只把已形成的前端产品设计编入大纲，并交付一套小红书内容社区感的模块化概念效果图。

## Scope Fence

- 范围内：Markdown、PNG、章节编号、Design Lock、视觉验收和项目索引。
- 范围外：前端/后端代码、真实平台接入、Logo 设计、外部写操作和生产发布。

## Approved Behavior

- 借鉴小红书的内容阅读节奏，不复制品牌资产。
- 保持旅行时间线、地图、预算、约束和证据的信息优先级。
- 6 张图每张只承担一个定义明确的交付职责。
- 不展示原始思维链和敏感运行信息。

## Design Constraints

- 架构：UI 依赖结构化状态，不表现 AgentScope 内部推理细节。
- 视觉：白色/暖灰底、红色重点、照片内容、轻边框和适度圆角；禁用暗色大屏、厚重渐变和卡片墙。
- 版权：无小红书 Logo、真实笔记图片、账号头像、受保护文案或水印。
- 数据：效果图仅使用合成示例，不表示真实营业时间、票价或地图路线。

## Execution Ledger

| call_id | 资产 | 依赖 | 计划状态 | 重试上限 |
|---|---|---|---|---:|
| IMG-001 | `00-product-overview.png` | 无 | succeeded | 0 |
| IMG-002 | `01-trip-intake.png` | IMG-001 风格参考 | succeeded | 0 |
| IMG-003 | `02-planning-hitl.png` | IMG-001 风格参考 | succeeded | 0 |
| IMG-004 | `03-itinerary-workspace.png` | IMG-001 风格参考 | succeeded | 0 |
| IMG-005 | `04-replan-compare.png` | IMG-001/002/003/004 风格参考 | succeeded | 0 |
| IMG-006 | `05-mobile-responsive.png` | IMG-001/002/003/004 风格参考 | succeeded | 0 |

依赖关系：IMG-001 串行先生成；IMG-002–004 可在同一隔离波次生成；IMG-005–006 在后续波次生成。每个工具返回后立即绑定目标文件，不按修改时间猜测。

## Test Obligations

- 大纲所有 `第 N 章` 编号从 1 连续到 27。
- 6 张图均能被本地查看工具打开。
- 每张图检查主体、布局、主操作、核心中文、裁切和品牌边界。
- 任何文字严重重叠、模块缺失、Logo 误用或无法辨认的主操作均不得判 PASS。

## Review Gates

- 生图前：Design Lock、模块矩阵和 Prompt 已冻结。
- 生图中：不因主观不满意自动追加候选；工具无输出时按基础设施失败记录。
- 生图后：逐张查看并记录 PASS/REVISE/INCONCLUSIVE，不把概念图冒充运行截图。

## Rewind Triggers

- 若用户要求严格复刻真实小红书页面，回到参考基线和品牌/授权评审。
- 若要求开始写 UI 代码，创建新的 UI 实现 Spec。
- 若生成图出现小红书 Logo、真实素材或明显布局硬失败，只修对应资产，不扩张为全套重抽。
