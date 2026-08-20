# TripPlan 前端设计资产

状态：目标设计 + 本地 HTML 交互原型 + Vue 模块化 Mock 前端

本目录是项目级前端产品与视觉设计的权威入口。图片均为 AI 生成的概念效果图，不是运行产品截图；`prototype/` 是本地静态交互原型，也不代表已批准的生产技术实现。

根目录 [`frontend/`](../../../frontend/README.md) 是依据本 Design Lock 独立实现的 Vue 3 Mock 前端。它用于展示模块拆分和交互触发，尚未连接真实五 Agent API；真实 REST/SSE 对接需先选择 Roadmap 中对应本地工作流并建立实际 Change。

## 文档

- [Design Lock 与模块设计](DESIGN.md)
- [最终 Prompt 集](PROMPTS.md)
- [视觉验收](VISUAL_ACCEPTANCE.md)
- [打开 HTML 交互原型](prototype/index.html)
- [原型使用说明](prototype/README.md)

## HTML 交互原型

原型贯通“需求入口 → 规划/HITL → 行程工作台 → 局部重规划”的可见闭环。它使用原生 HTML/CSS/JavaScript 和合成数据，无构建步骤、无后端、无外部调用。

## 效果图

| 编号 | 模块 | 文件 |
|---|---|---|
| 00 | 完整产品总览 | [查看](assets/00-product-overview.png) |
| 01 | 旅行需求入口与澄清 | [查看](assets/01-trip-intake.png) |
| 02 | Agent 规划进度与 HITL | [查看](assets/02-planning-hitl.png) |
| 03 | 分日行程、地图与证据工作台 | [查看](assets/03-itinerary-workspace.png) |
| 04 | 局部重规划与版本对比 | [查看](assets/04-replan-compare.png) |
| 05 | 移动端响应式体验 | [查看](assets/05-mobile-responsive.png) |

## 00 完整产品总览

![TripPlan 完整产品总览](assets/00-product-overview.png)

## 01 旅行需求入口与澄清

![TripPlan 旅行需求入口与澄清](assets/01-trip-intake.png)

## 02 Agent 规划进度与 HITL

![TripPlan Agent 规划进度与 HITL](assets/02-planning-hitl.png)

## 03 分日行程、地图与证据工作台

![TripPlan 分日行程、地图与证据工作台](assets/03-itinerary-workspace.png)

## 04 局部重规划与版本对比

![TripPlan 局部重规划与版本对比](assets/04-replan-compare.png)

## 05 移动端响应式体验

![TripPlan 移动端响应式体验](assets/05-mobile-responsive.png)

## 使用规则

- 后续 UI Spec 必须引用 `DESIGN.md`，并说明任何偏离。
- 效果图只锁定任务、信息层级、布局角色和视觉方向；不锁定像素、组件库或前端框架。
- 不从图片反推 API、数据精度、营业事实或权限。
