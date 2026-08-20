# TripPlan 前端 Design Lock

状态：生效的设计基线；已用于静态 HTML 原型，生产 UI 尚未实现  
版本：1.0.0  
日期：2026-08-20

## 1. 设计目标

- 目标界面：响应式 Web 旅行规划工作台。
- 用户/场景：自由行用户在行前表达需求、等待规划、处理冲突、阅读和修改行程。
- 主要任务：得到可信、可执行、可修改、可追溯的分日旅行计划。
- 主操作：开始规划、回答关键澄清、处理决策、局部重规划、接受版本。
- 次操作：查看来源、预算、备选方案、暂停、取消、导出。
- 非目标：小红书内容发布、预订支付、Agent 调试、纯聊天或笔记 Feed 产品。
- 参考模式：结构借鉴与风格探索，不严格复刻。

## 2. 参考证据与视觉 DNA

公开参考：[小红书 Explore](https://www.xiaohongshu.com/explore)，读取日期 2026-08-20。

本轮只读检查说明：OpenCLI 搜索因登录墙返回 `AUTH_REQUIRED`，未继续要求登录；随后通过公开网页读取了 Explore 页面中的图片、短标题、作者和互动数字结构。未下载或复用任何笔记素材。

### 可采用

- 图片优先、短标题、轻量元信息的内容节奏。
- 白色主画布、大留白、低干扰导航和红色重点操作。
- 12–16px 适度圆角、轻边框/轻阴影、内容图片承担主要视觉记忆。
- 简短、生活化、直接面向用户任务的中文文案。
- 用紧凑标签表达主题和偏好，但不把所有控件做成胶囊。

### 不采用

- 小红书 Logo、商标字体、真实笔记图片、头像、标题或互动数据。
- 瀑布流作为核心工作区；旅行行程必须按日期和时间顺序组织。
- “点赞/收藏/关注”心智；替换为来源、证据、替换和重规划。
- 红色无差别覆盖所有状态；硬冲突同时依靠图标、标题和文字表达。

### 视觉 DNA

- 信息架构：内容先于控制，重要动作靠近当前内容。
- 布局骨架：轻顶部导航 + 聚焦主画布 + 按需展开的辅助面板。
- 密度：入口轻、工作台中等、证据抽屉紧凑。
- 字体：清晰无衬线，标题 600–700，正文 400–500，数字使用稳定等宽感。
- 色彩：暖白/纯白、炭黑、浅灰、内容红；旅行图片提供场景色。
- 组件语言：细边框、轻阴影、适度圆角、照片缩略图、明确主按钮。
- 状态：进度以步骤和摘要表达；冲突以结构化决策表达。
- 独特记忆点：红色旅行路线连接时间线和地图，高亮当前选择。

## 3. 任务模型

| 模块 | 用户此刻唯一主任务 | 主操作 | 必须看见 |
|---|---|---|---|
| 需求入口 | 说清楚想要什么旅行 | 开始规划 | 目的地、日期、同行人、预算/偏好摘要 |
| 澄清 | 补齐阻断规划的信息 | 提交补充 | 已理解内容、1–3 个关键问题、数据用途 |
| 规划/HITL | 理解当前进度并处理必要决策 | 继续/批准/修改 | 阶段、任务摘要、冲突、影响、选项 |
| 行程工作台 | 看懂每天去哪、何时去、怎么走 | 选择/替换时间段 | DayPlan、地图、预算、证据、约束、备选 |
| 重规划 | 判断新方案是否值得接受 | 接受新版本 | 旧/新差异、原因、影响范围、版本号 |
| 移动端 | 在路上快速查看当天安排 | 切换日期/打开地图 | 当天时间线、下一站、导航、离线/来源状态 |

## 4. 信息模型

### 必须显示

- 旅行标题、日期范围、人数/同行人、版本和状态。
- 分日时间线、地点、时间段、交通方式、停留/缓冲。
- 路线地图及与时间线的同步选择。
- 预算区间、币种、覆盖范围。
- 硬冲突、软偏好取舍、未知信息和修复建议。
- 来源类型、获取时间和待核实信息。
- 局部重规划范围与新旧版本差异。

### 可选显示

- Tool/Skill 友好摘要、耗时、成本摘要、天气、附近灵感。
- 分享、导出、历史行程和协作入口。

### 不显示

- 原始 Chain-of-Thought、完整 Prompt、秘密、Cookie、认证头和第三方正文。
- 无授权外部写操作、伪造的精确价格/路线/营业时间。

### 状态覆盖

`loading`、`empty`、`needs_clarification`、`planning`、`awaiting_approval`、`needs_decision`、`partial`、`ready`、`replanning`、`failed`、`cancelled`、`disabled`。

## 5. 布局与几何模型

### 桌面 1440px

- 顶部固定导航：64px，承载产品名、行程上下文和全局动作。
- 结果工作台：左侧日期栏 144–176px，中部时间线自适应，右侧地图/检查器 38–42%。
- 内容最大宽度：1440–1600px；页面边距 24–32px。
- 主滚动发生在时间线，地图保持粘性；抽屉不改变主画布宽度。

### 平板 768px

- 日期栏改为顶部横向标签。
- 时间线和地图使用分屏或显式切换，不把三栏硬压缩。

### 手机 375px

- 单列时间线，日期标签横向粘性。
- 地图、预算、来源使用底部抽屉或全屏层。
- 底部固定当前上下文主操作，触控目标不小于 44px。

### 文本策略

- 地点标题最多两行；超长来源标题省略但保留可访问全称。
- 金额始终显示币种和范围；缺失值显示“待核实”，不显示 `0`。
- 中英文混排不压缩主操作；按钮文本不换行。

## 6. Design Lock

- 视觉方向：小红书内容社区感 × 可编辑旅行刊物。
- 产品性格：轻松、生活化、可信、克制、可操作。
- 色彩：品牌/主操作红约 `#FF2442`；炭黑约 `#1F1F1F`；次级灰约 `#666666`；背景 `#FAFAFA/#FFFFFF`；通过与警告使用独立语义色并配文字。
- 字体/层级：中文系统无衬线；页面标题 28–34px，模块标题 18–22px，正文 14–16px，辅助信息 12–13px。
- 间距/密度：4/8px 基准；主要区域 20–32px 间距；工作台不做营销式大 Hero。
- 圆角/阴影：图片和主容器 12–16px；按钮 8–12px；阴影很轻，边界优先用浅灰线。
- 组件语言：照片缩略图、时间线、地图针点、证据标签、结构化决策面板、版本 diff。
- 动效：只用于步骤推进、路线同步、抽屉和 diff；尊重 reduced motion。
- 禁止漂移：不变成红色大屏、不变成瀑布流、不堆同权重卡片、不显示 Agent 头像群聊、不复制小红书品牌资产。
- 可调整范围：正式品牌色、字体、地图皮肤、插画/摄影资产和具体组件库由 UI 实现 Spec 批准。

## 7. 模块与运行时能力映射

| 前端模块 | 运行时能力 |
|---|---|
| 需求入口/澄清 | `requirement-normalizer` |
| 灵感候选/来源 | `place-research` + 只读内容/官方 Tools |
| 地图和交通 | `route-planning` + 地图 Tool |
| 分日时间线 | `itinerary-composition` |
| 预算 | `budget-planning` + 确定性计算 |
| 冲突和 HITL | `constraint-validation` + Hook |
| 重规划 | `alternative-planning` + 受影响范围重算 |
| 汇总/导出 | `trip-summary-table` |

## 8. Visual Intent Contract

- `preserve`：TripPlan 产品定位、时间线/地图主结构、白底红色重点、原创建计、无真实小红书素材。
- `change`：把抽象文字方案转化为高保真 Web 产品效果图；从大纲外方案升级为可按模块评审的视觉资产。
- `explore`：无；本轮不做 A/B 方向探索。
- `unknown`：正式品牌字体、Logo、真实地图皮肤和商用照片来源；不得在概念图中伪装为已批准事实。

## 9. 系列生成矩阵

| call_id | 画布 | 模块焦点 | 精确主文案 | 必须可见 |
|---|---|---|---|---|
| IMG-001 | 16:10 桌面展示板 | 完整产品总览 | `TripPlan`、`把想去的地方，变成走得通的行程` | 入口、进度、结果、移动端缩略 |
| IMG-002 | 16:10 桌面 | 需求入口与澄清 | `开始规划`、`我已经理解这些` | 自然语言输入、最少字段、偏好、澄清 |
| IMG-003 | 16:10 桌面 | 规划进度与 HITL | `正在规划成都 4 日行程`、`需要你的决定` | 阶段、任务摘要、来源、冲突选项 |
| IMG-004 | 16:10 桌面 | 行程工作台 | `成都 4 日慢旅行`、`Day 2` | 日期栏、时间线、地图、预算、证据 |
| IMG-005 | 16:10 桌面 | 重规划对比 | `局部重规划`、`接受新版本` | 旧/新版本、diff、原因、影响范围 |
| IMG-006 | 16:10 展示板 | 移动端响应式 | `今天的行程`、`打开地图` | 入口、进度、当天、地图/证据四手机态 |

生成预算：6 次内置 `image_gen` 调用，默认不自动重试。IMG-001 是风格锚点；其余资产沿用同一 Design Lock，但各自独立完成模块任务。

## 10. 通用 Prompt Lock

```text
Use case: ui-mockup
Asset type: high-fidelity Chinese responsive web product mockup, straight-on presentation, 16:10 landscape
Primary request: an original TripPlan AI travel-planning product, inspired by the content-first rhythm of a Chinese lifestyle community app but not copying any branded screen
Style: realistic shippable product UI, white and warm-gray canvas, restrained vivid red accent, charcoal typography, original travel photography, 12–16px rounded media, thin borders, very soft shadows, generous whitespace
Layout: practical task-first information hierarchy; timeline and map are primary in planning results; no decorative card wall
Typography: legible simplified Chinese, concise labels, stable numeric hierarchy
Constraints: no Xiaohongshu logo or trademark, no real note screenshots or avatars, no watermarks, no chain-of-thought, no dark dashboard, no excessive gradients, no perspective distortion, no overlapping or cropped main text
```

每个模块调用在上述 Prompt Lock 后追加系列矩阵中的模块布局、精确文案和必显元素。

## 11. 视觉验收硬门

- 主任务和主按钮一眼可理解。
- 时间线、地图、预算、证据或决策等模块焦点完整可见。
- 无小红书 Logo、真实笔记素材或类似商标字样。
- 无严重文字重叠、主文案裁切、透视扭曲和暗色工程大屏风格。
- 多图的红色、背景、圆角、排版密度和照片语言保持同一系列。
- 因本轮无真实运行产品，结论只评价“概念效果图”，不得写成浏览器/实现 PASS。
