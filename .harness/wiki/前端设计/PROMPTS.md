# TripPlan 概念效果图最终 Prompt 集

状态：已执行  
日期：2026-08-20  
执行路径：Codex 内置 `image_gen`  
调用数：6；自动重试：0

以下是本轮实际提交给内置图像工具的最终 Prompt。IMG-002–004 使用 IMG-001 作为风格参考；IMG-005–006 使用前四张图片作为同系列参考。参考图片只控制视觉系统，不是编辑目标。

## IMG-001 完整产品总览

```text
Use case: ui-mockup
Asset type: high-fidelity Chinese responsive web product overview board, straight-on, 16:10 landscape
Primary request: create a complete visual overview for an original AI travel-planning product named "TripPlan". Show one large desktop itinerary workspace as the hero, plus four smaller but distinct product states around it: new-trip intake, planning progress, human decision, and mobile day plan. This is a cohesive product design presentation board, not concept art.
Product task: turn a natural-language travel request into a trustworthy, editable, evidence-backed itinerary.
Style: inspired by the content-first rhythm of a modern Chinese lifestyle community app: white and warm-gray canvas, restrained vivid red accent, charcoal typography, original travel photography, 12–16px rounded media, thin borders, very soft shadows, generous whitespace. Original product identity only.
Hero layout: top navigation with "TripPlan"; left day selector; center time-based itinerary with photo thumbnails; right route map and evidence inspector; bottom budget and constraint summary.
Text (verbatim, prominent only): "TripPlan", "把想去的地方，变成走得通的行程", "成都 4 日慢旅行", "开始规划", "正在规划", "需要你的决定", "Day 2", "预算 ¥7,200–8,100".
Visual hierarchy: product UI first, travel photos second, decorative elements last. Make red route lines connect timeline and map.
Constraints: no Xiaohongshu logo or trademark, no real note screenshots or avatars, no watermarks, no chain-of-thought, no dark dashboard, no excessive gradients, no card-wall clutter, no perspective distortion. Keep main Chinese text crisp, readable, non-overlapping, and inside its panels. Use original synthetic Chengdu travel imagery only.
```

## IMG-002 旅行需求入口与澄清

```text
Use case: ui-mockup
Asset type: high-fidelity Chinese desktop web product mockup, straight-on, 16:10 landscape
Input images: Image 1 is a style and design-system reference only; do not edit or reproduce its exact screen.
Primary request: create the TripPlan "new trip intake + clarification" module. Split the browser page into a spacious main intake canvas and a contextual clarification panel. The user is planning a 4-day Chengdu trip with parents, low walking intensity, food and panda interests, and an 8000 RMB budget.
Style: preserve Image 1's original TripPlan visual language—white and warm-gray canvas, restrained vivid red accent, charcoal text, original travel photography, thin borders, very soft shadows, 12–16px rounded media, generous whitespace, content-first Chinese lifestyle-community rhythm.
Main layout: top navigation with "TripPlan"; a friendly hero statement; one large natural-language input; compact structured fields for destination, dates, companions, and budget; preference chips; a vivid red primary button. Below, show a small original travel-inspiration photo strip, not a masonry feed.
Clarification panel: title "我已经理解这些"; show a concise requirement summary and two key questions, including whether the budget includes accommodation and preferred walking intensity; clear privacy/use note; one confirm action.
Text (verbatim, prominent only): "TripPlan", "把想去的地方，变成走得通的行程", "成都", "10月1日—10月4日", "2位成人 + 2位长辈", "预算 ¥8,000", "轻松", "美食", "熊猫", "低步行", "开始规划", "我已经理解这些", "确认并继续".
Constraints: no Xiaohongshu logo or trademark, no real note screenshots or avatars, no watermarks, no chain-of-thought, no dark dashboard, no excessive gradients, no cluttered card wall, no perspective distortion. Keep main Chinese text crisp, readable, non-overlapping, inside panels.
```

## IMG-003 Agent 规划进度与 HITL

```text
Use case: ui-mockup
Asset type: high-fidelity Chinese desktop web product mockup, straight-on, 16:10 landscape
Input images: Image 1 is a style and design-system reference only; do not edit or reproduce its exact screen.
Primary request: create the TripPlan "Agent planning progress + human-in-the-loop decision" module for a Chengdu 4-day trip. This is a practical product screen, not an engineering trace dashboard.
Style: preserve Image 1's TripPlan visual language—white and warm-gray canvas, restrained vivid red accent, charcoal text, original travel photos, thin borders, very soft shadows, 12–16px rounded media, generous whitespace.
Layout: top navigation and trip summary; main left region shows a six-stage horizontal/vertical planning stepper with completed, active, and pending states; center shows concise task summaries and source/evidence updates; right contextual panel is a clear human decision card triggered by a hard scheduling conflict.
Planning stages (verbatim): "理解需求", "查找候选", "计算路线", "编排行程", "校验约束", "生成备选".
Decision panel: title "需要你的决定"; explain that Chengdu Panda Base and Sanxingdui cannot both fit the selected time window; show three structured options "保留熊猫基地", "保留三星堆", "调整日期"; actions "修改需求" and "确认并继续".
Other text (verbatim, prominent only): "正在规划成都 4 日行程", "已核对 12 个地点", "3 个来源待确认", "暂停", "取消".
Constraints: show task summaries, sources, timestamps and effects, never chain-of-thought or raw prompts. No Xiaohongshu logo or trademark, no real note screenshots or avatars, no watermarks, no dark engineering dashboard, no excessive gradients, no perspective distortion. Keep important Chinese text readable and non-overlapping.
```

## IMG-004 分日行程、地图与证据工作台

```text
Use case: ui-mockup
Asset type: high-fidelity Chinese desktop travel-planning workspace, straight-on, 16:10 landscape
Input images: Image 1 is a style and design-system reference only; do not edit or reproduce its exact screen.
Primary request: create the definitive TripPlan itinerary workspace for a 4-day slow Chengdu trip. This is the product's core screen.
Style: preserve Image 1's TripPlan visual language—white and warm-gray canvas, restrained vivid red accent, charcoal typography, original synthetic Chengdu travel photography, thin borders, very soft shadows, 12–16px rounded media, generous whitespace. Content-first and lifestyle-oriented, but clearly a planning tool.
Desktop geometry: fixed 64px top bar; left day navigation about 160px; central itinerary timeline as the largest readable region; right route map and evidence inspector around 40%; bottom summary band.
Required modules: Day 1–Day 4 navigation; "Day 2" active; time-based VisitSlots with photos, times, duration, travel mode, cost, replace action; a synchronized Chengdu route map with red path and numbered stops; evidence/source drawer with official vs community source labels and retrieval time; budget breakdown; hard-conflict count; unknown facts; rainy-day alternative.
Text (verbatim, prominent only): "TripPlan", "成都 4 日慢旅行", "Day 2", "08:00 成都大熊猫繁育研究基地", "12:30 午餐", "14:30 杜甫草堂", "17:30 宽窄巷子", "换一个地点", "预算 ¥7,200–8,100", "0 个硬冲突", "3 条待核实", "雨天备选", "证据与来源", "重新规划".
Constraints: timeline and map are co-primary; no card-wall dashboard, no Xiaohongshu logo or trademark, no real note screenshots or avatars, no watermarks, no chain-of-thought, no excessive gradients, no perspective distortion. Keep main text crisp and readable, no overlap or crop.
```

## IMG-005 局部重规划与版本对比

```text
Use case: ui-mockup
Asset type: high-fidelity Chinese desktop web product mockup, straight-on, 16:10 landscape
Input images: Images 1–4 are style and product-system references only. Preserve their shared TripPlan design language; do not edit them or copy an exact screen.
Primary request: create the TripPlan "local replan + version comparison" module. The user replaces one attraction on Day 2 and must compare the old and new itinerary before accepting.
Style: same coherent TripPlan series—white and warm-gray canvas, restrained vivid red accent, charcoal typography, original synthetic Chengdu travel imagery, thin borders, very soft shadows, 12–16px rounded media, generous whitespace. Content-first and task-focused.
Layout: top bar with trip context; left narrow change-request summary; center split comparison between "原方案 v3" and "新方案 v4"; right impact/evidence inspector. Use a clean structured diff, not a code diff.
Required visible changes: "杜甫草堂" is replaced by "金沙遗址博物馆"; Day 2 afternoon route changes; walking decreases by 1.8 km; budget increases by ¥60; one evidence source updated; all other days remain unchanged. Include small before/after route mini-maps and timeline rows with red highlights only on changed parts.
Text (verbatim, prominent only): "TripPlan", "局部重规划", "只修改 Day 2 下午", "原方案 v3", "新方案 v4", "杜甫草堂", "金沙遗址博物馆", "步行减少 1.8 km", "预算增加 ¥60", "其余 3 天不变", "保留旧版本", "继续调整", "接受新版本".
Constraints: no Xiaohongshu logo or trademark, no real note screenshots or avatars, no watermark, no chain-of-thought, no dark dashboard, no excessive gradients, no code-diff styling, no perspective distortion. Main Chinese text must be crisp and non-overlapping; changed scope must be immediately obvious.
```

## IMG-006 移动端响应式体验

```text
Use case: ui-mockup
Asset type: high-fidelity mobile responsive UI presentation board, straight-on, 16:10 landscape
Input images: Images 1–4 are style and product-system references only. Preserve their shared TripPlan design language; do not edit them or copy an exact screen.
Primary request: create a cohesive four-phone presentation of the TripPlan mobile experience. Each phone shows a different real product state, left to right: new trip intake, planning progress, today's itinerary, and full-screen route map with evidence bottom sheet.
Style: same TripPlan series—white and warm-gray surfaces, restrained vivid red accent, charcoal typography, original synthetic Chengdu travel photos, thin borders, very soft shadows, 14px rounded media, generous but mobile-efficient spacing. Original brand only.
Phone 1: natural-language input, compact destination/date companions chips, red "开始规划" button.
Phone 2: six-stage compact progress, current task, source updates, pause action, no raw reasoning.
Phone 3: sticky Day 2 tabs, vertical timeline with next stop, transport, budget mini-summary, bottom action.
Phone 4: Chengdu route map with red numbered path; evidence/source bottom sheet with official/community labels and retrieval time.
Text (verbatim, prominent only): "TripPlan", "开始规划", "正在规划", "今天的行程", "Day 2", "下一站", "成都大熊猫繁育研究基地", "打开地图", "换一个地点", "证据与来源", "3 条待核实".
Composition: four complete phone frames evenly spaced on a clean white product-design board, no perspective rotation, full phone screens visible.
Constraints: no Xiaohongshu logo or trademark, no real note screenshots or avatars, no watermark, no chain-of-thought, no dark dashboard, no excessive gradients, no overlapping phone frames, no clipped bottom actions. Keep essential Chinese labels legible.
```

