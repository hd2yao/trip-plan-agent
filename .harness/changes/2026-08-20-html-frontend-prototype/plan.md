# TripPlan HTML 前端交互原型实现方案

状态：completed  
日期：2026-08-20

## 推荐方案

采用单文件静态原型：HTML 承载语义结构，CSS 变量承载 Design Lock，少量原生 JavaScript 驱动视图和演示状态。这个方案无需安装依赖，用户可以直接打开，同时足以验证信息架构、状态转换、响应式和基础可访问性。

## 第一性原理评审

- 用户需要“看见并体验”产品，不需要先搭正式工程脚手架。
- 本轮要证明的是前端产品闭环，不是 AgentScope、API 或部署能力。
- 一个自包含 HTML 是当前验收下最短、最可移植、最容易回退的路径。
- 正式组件化只有在技术栈和 API 合同批准后才有真实消费者，当前不预建。

## 架构和状态流

```text
原生 HTML 语义视图
      ↓ data-view / data-action
浏览器内存中的演示状态
      ↓ render / aria-live
入口 → 规划/HITL → 工作台 → 重规划 → 工作台 v4
```

- 权威状态：当前视图、选择的冲突方案、当前 Day、证据抽屉状态和方案版本。
- 状态刷新：按钮触发后同步渲染；刷新页面后重置。
- 降级：JavaScript 不可用时仍能阅读入口和原型声明，但交互不保证。

## 变更文件

- `.harness/wiki/前端设计/prototype/index.html`
- `.harness/wiki/前端设计/prototype/README.md`
- `.harness/wiki/前端设计/README.md`
- `.harness/PROJECT_STATE.md`
- 本变更包的 Spec/Plan/Tasks/Execution Contract/Verification
- `output/playwright/html-prototype/*.png`

## 实现批次

- Batch 1：建立页面壳、Design Tokens、五个视图和原型声明。
- Batch 2：实现核心交互、状态播报和工作台状态同步。
- Batch 3：实现 1440/768/375 响应式与键盘/触控基础门禁。
- Batch 4：本地服务、Playwright 流程验证、截图和收敛记录。

## 测试和验证

- 静态结构探针：视图、关键操作、`aria-live`、表单标签、Design Tokens、无外部 URL。
- 浏览器流程：入口 → HITL → 工作台 → 日期切换 → 证据 → 重规划 → 接受版本。
- 视口检查：`document.documentElement.scrollWidth <= innerWidth`。
- 控制台检查：无 JavaScript error。
- 截图：1440×1000、768×1024、375×812。
- 基础可访问性清单：颜色/文字替代、键盘焦点与顺序、表单标签。

## 风险和回退

- 回退只需删除原型目录、本变更包和 Playwright 产物，并恢复两个索引文件；不涉及数据迁移和外部状态。
- 若 Playwright 环境不可用，保留静态探针结果并将浏览器验收标记为 INCONCLUSIVE，不伪造通过。
- 若任一视口出现溢出、重叠或主操作缺失，按最小区域修复后重新截图，不扩大到正式前端工程。
