# Python Harness 基线重构验证收据

状态：completed  
日期：2026-08-20

## 验收结果

| AC | 结果 | 证据 |
|---|---|---|
| AC-001 | pass | AGENTS、Owner、Rules、Wiki、ADR 和大纲固定 Supervisor/XHS/Route/Itinerary/Budget |
| AC-002 | pass | Constitution/Project State 已删除；活动 Markdown 无指向它们的链接 |
| AC-003 | pass | Harness 包含 Owner、8 Rules、6 Skills、5 Wiki 入口、ROADMAP、模板与 Changes |
| AC-004 | pass | 六阶段状态机在 Owner、开发流程、Skills、Changes 一致 |
| AC-005 | superseded | 当时验证的参考结果映射路线图已撤销；当前证据见[本地路线图再生成验证收据](../2026-08-20-local-roadmap-regeneration/verify.md) |
| AC-006 | pass | 主大纲 9 篇 27 章连续，五 Agent/A2A/Nacos/MCP/PlanNotebook/Hook/HITL 探针齐全 |
| AC-007 | pass | `frontend/` 具备 Router、Pinia、models、services、components、views 和 Mock 触发流程 |
| AC-008 | pass | 1440/768/375 真实浏览器截图；375 文档宽度未超过 viewport，核心流程可操作 |
| AC-009 | pass | 59 个 Markdown 文件 0 失效相对链接；6/6 Skills frontmatter 通过；类型检查和生产构建通过 |

## 执行证据

- 原始 TXT 与远端副本 SHA-256 一致：`6a01ddbfc705c2ddeb8c4b4ed32b65aac98f4c0ba3f8b4c05c8bf1c24ebd7eba`。
- `npm run build`：使用 Node v24.19.0，`vue-tsc --build` 与 Vite 8.2.2 构建通过，50 modules transformed。
- 浏览器流程：入口点击“开始规划”进入规划现场；确认 HITL 后出现“查看完整行程”；进入工作台后日期、时间线与证据选择可见。
- 浏览器控制台：0 error / 0 warning。
- 可访问性：skip link、表单 label、语义 radio、地图可访问名称、可见焦点和 44px 手机按钮通过基础检查。

## 截图

- [需求入口 1440](../../../output/playwright/intake-1440.png)
- [五 Agent 规划与 HITL 1440](../../../output/playwright/planning-1440.png)
- [行程工作台 1440](../../../output/playwright/workspace-1440.png)
- [行程工作台 768](../../../output/playwright/workspace-768.png)
- [行程工作台 375](../../../output/playwright/workspace-375.png)
- [模块拆分 1440](../../../output/playwright/modules-1440.png)

## 未验证与边界

- 未验证 Python AgentScope、A2A、Nacos、MCP、LLM、Redis、真实 REST/SSE、外部数据源和部署；这些能力均未实现。
- 没有执行生产发布、登录、抓取、外部写入或账号操作。
- 当前目录不是 Git 仓库，因此无 commit/branch/PR。
