# TripPlan HTML 交互原型

状态：本地可运行评审原型  
日期：2026-08-20

## 打开方式

直接双击或浏览器打开 [`index.html`](index.html) 即可，不需要安装依赖或构建。

如需通过本地 HTTP 查看：

```bash
python3 -m http.server 4173 --directory .harness/wiki/前端设计
```

然后访问 `http://127.0.0.1:4173/prototype/`。这样效果图画廊也能从同一静态服务加载。

## 可操作流程

```text
新建行程
→ 开始规划
→ 选择 HITL 冲突方案
→ 确认并继续
→ 切换 Day / 查看证据
→ 换一个地点
→ 对比并接受 v4
```

顶部模块导航也可以直接打开任意视图，便于单独评审。

## 边界

- 页面只使用原生 HTML、CSS 和 JavaScript。
- 全部行程内容为合成演示数据，刷新页面后状态重置。
- 不接 AgentScope、模型、地图、小红书、后端、数据库或外部网络。
- 不是正式产品、导航依据或可用旅行方案。

## 验证

- [浏览器验证收据](../../../changes/2026-08-20-html-frontend-prototype/verification.md)
- 浏览器证据位于项目 `output/playwright/html-prototype/`。
