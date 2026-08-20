# TripPlan HTML 前端交互原型执行契约

状态：completed  
日期：2026-08-20

## Intent Lock

- 只把已批准的前端 Design Lock 落成一个可直接查看和操作的 HTML 评审原型。

## Scope Fence

- 范围内：单文件 HTML、原生 CSS/JavaScript、本地概念图、响应式、基础可访问性、浏览器验证和项目索引。
- 范围外：正式工程脚手架、AgentScope/Python、后端/API、真实数据、平台接入、账号和外部写操作。

## Approved Behavior

- 页面以合成成都四日行程演示产品闭环。
- 用户操作只改变浏览器内存中的演示状态。
- 视图切换、Day 切换、证据展开和版本接受必须有可见反馈。
- 不显示 Chain-of-Thought、Prompt、秘密或平台受限内容。

## Design Constraints

- 视觉：保持 Design Lock 的暖白画布、炭黑文字、克制红色、轻边界、12–16px 圆角和内容优先节奏。
- 布局：桌面三栏，平板重组，手机单列；不把桌面页面等比压缩。
- 状态：`currentView`、`decision`、`day`、`evidenceOpen`、`version` 是唯一权威状态；不从按钮文案反推。
- 数据：所有地点、金额、路线、时间和来源均为合成数据或待核实。
- 依赖：不得新增 npm 包、CDN、远程字体、外部图片、地图 SDK 或网络调用。
- 可访问性：语义按钮和标签、可见焦点、状态播报、44px 触控、reduced motion。

## Task Batches

- Batch 1：T002，结构与视觉。
- Batch 2：T003，交互与状态。
- Batch 3：T004，响应式与可访问性。
- Batch 4：T005–T006，验证与收敛。

## Test Obligations

- 每个 AC 必须映射任务和证据。
- 检查三种视口横向溢出、主操作、导航、长中文和固定底部操作。
- 检查完整状态流和接受版本后的 `v4` 可见反馈。
- 控制台不得有 error，页面不得产生外部网络依赖。

## Review Gates

- 实现前：Spec、Design Lock、状态源、Scope Fence 一致。
- 实现中：只使用原生能力和项目内资产，不预建生产架构。
- 实现后：新鲜运行页面截图、控制台、几何和基础可访问性全部留证。

## Rewind Triggers

- 要接入真实 Agent、API、地图、数据源、账号或部署时回到新 Spec。
- 设计要求实质偏离 Design Lock 时先更新设计契约。
- 浏览器依赖缺失或截图无法确认运行产物时，标记 INCONCLUSIVE 并停止伪验收。
- 任何外部网络、写操作或真实数据需求出现时暂停并请求授权。
