# TripPlan Vue 前端原型

这是基于项目 Design Lock 独立实现的 Vue 3 模块化 Mock 前端，用于评审五 Agent 旅游规划的最终产品形态；不连接 AgentScope、后端 API、Nacos、MCP、LLM 或真实小红书数据。

## 运行

```bash
npm install
npm run dev
```

生产构建验证：

```bash
npm run build
npm run preview
```

## 路由与触发

- `/intake`：旅行需求入口；点击“开始规划”调用 `mockTripService` 并进入规划页。
- `/planning/:planId`：五 Agent 规划进度与 HITL；确认决定后进入结果工作台。
- `/workspace/:planId`：日期、时间线、模拟地图、证据、预算和版本模块。
- `/modules`：按产品模块拆分的总览与目标 REST/SSE 触发说明。

## 模块边界

- `models/`：前端耐久数据合同。
- `services/`：当前 Mock、未来 REST/SSE 适配边界。
- `stores/`：Pinia 页面间状态和选择状态。
- `components/`：Agent、需求、HITL、时间线、地图证据、预算模块。
- `views/`：入口、规划、工作台和模块总览。

真实接口接入属于 `.harness/changes/ROADMAP.md` 的“前后端真实规划闭环”本地工作流；本目录存在不能视为该工作流完成，也不会预先占用 Change ID。

## 本轮浏览器截图

- [需求入口 1440](../output/playwright/intake-1440.png)
- [五 Agent 规划与 HITL 1440](../output/playwright/planning-1440.png)
- [行程工作台 1440](../output/playwright/workspace-1440.png)
- [行程工作台 768](../output/playwright/workspace-768.png)
- [行程工作台 375](../output/playwright/workspace-375.png)
- [模块拆分 1440](../output/playwright/modules-1440.png)
