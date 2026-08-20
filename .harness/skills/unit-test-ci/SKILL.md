---
name: unit-test-ci
description: 在 ci 阶段运行并解释 C-NNN 的格式、类型、架构、测试、评测和敏感信息门禁；默认不修改业务代码或执行部署。
---

# CI 与质量门禁 Skill

## 目标

以可复核证据判断当前变更能否通过约定门禁，并把失败分类为代码、测试、环境、依赖、数据或基础设施问题。

## 必读

- 当前 Spec 和任务映射。
- `.harness/rules/开发流程规范.md`。
- `.harness/rules/测试评测与质量门禁.md`。
- 项目实际声明的测试和 CI 入口。

## 执行顺序

按成本由低到高运行当前变更相关门禁：

1. 文件、配置和敏感信息检查。
2. 格式与 lint。
3. 类型检查。
4. 聚焦单元与契约测试。
5. 五 Agent 依赖方向与 A2A/MCP 架构测试。
6. 必要的集成测试。
7. 受影响 Golden Cases 或对抗评测。
8. 只有发布门明确要求时运行完整套件。

不得虚构不存在的命令；先从 `pyproject.toml`、CI 配置、README 或已有脚本发现真实入口。

## 失败分类

- `product_failure`：实现违反验收。
- `test_failure`：测试合同错误、脆弱或与已批准规格冲突。
- `environment_failure`：运行环境缺依赖、权限或服务。
- `external_failure`：第三方服务不可用或限流。
- `flaky_or_unknown`：证据不足，需最小复现或有限重跑。

只对疑似瞬态失败进行一次有理由的重跑。需要修复代码时报告根因并切换到 `coding-skill`；未经用户要求不在 CI 分诊中顺手改业务逻辑。

## 输出

- 运行的命令或门禁。
- 通过、失败、跳过数量。
- 首个根因和受影响验收。
- 是否可复现。
- 未运行项及原因。
- 发布建议：`pass`、`blocked` 或 `needs-evidence`。

所有适用门禁全绿后将 Change 推进为 `verifying`；失败按根因退回 coding/testing/reviewing。
