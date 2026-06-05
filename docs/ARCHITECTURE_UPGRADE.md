# ESS 平台架构升级说明

## 目标

本次升级把工程从“桌面壳里直接堆业务页面”的方式，调整为“统一应用壳 + 共享核心能力 + 独立业务模块”的结构。

核心目的有三点：

- 让 `LocalEMS / BMS / PCS` 成为可独立演进的业务模块
- 让桌面端、Web 端、服务端、Agent 端共用一套模块注册与装配机制
- 为后续新增消防、冷却、配电等设备类型预留统一扩展位

## 目录分层

### 应用壳

- `apps/desktop`
  - Electron 桌面壳
  - 负责窗口生命周期、连接中心、工作台、多窗口能力
- `apps/web`
  - Web 门户壳
  - 负责登录、项目/站点入口、云端业务承载
- `apps/server`
  - 统一服务端
  - 负责认证、权限、配置、模块元数据、后续云端 API
- `apps/agent`
  - 本地 Agent 壳
  - 负责协议适配、设备发现、离线缓存、诊断采集

### 共享核心包

- `packages/device-core`
  - 设备模块清单、运行平台、共享能力定义
- `packages/workspace-core`
  - 业务模块目录、平台注册表、模块筛选与装配
- `packages/protocol-core`
  - 连接协议与驱动描述
- `packages/config-core`
  - 配置模型与配置快照
- `packages/module-catalog`
  - 聚合所有业务模块，向各端暴露统一注册入口

### 业务模块

- `modules/localems`
- `modules/bms`
- `modules/pcs`

每个模块现在都按同一骨架拆分：

- `manifest`
- `models`
- `services`
- `store`
- `workflows`
- `pages`
- `widgets`
- `server`
- `agent`

这意味着后续每个设备类型都可以独立开发业务逻辑，同时仍然复用共享能力。

## 当前已落地内容

### 1. 统一模块清单机制

`LocalEMS / BMS / PCS` 不再只是首页卡片配置，而是具备独立的业务模块声明。

每个模块都通过 `manifest` 描述：

- 模块基础信息
- 支持的平台
- 共享能力依赖
- 桌面端贡献
- Web 端贡献
- Server 端贡献
- Agent 端贡献

统一聚合入口在：

- [packages/module-catalog/src/index.ts](C:\project\ess\packages\module-catalog\src\index.ts)

### 2. 桌面端接入模块注册表

桌面端现在不再硬编码设备卡片，改为从模块目录动态生成：

- [apps/desktop/src/module-registry.ts](C:\project\ess\apps\desktop\src\module-registry.ts)
- [apps/desktop/electron/services/connection-manager.ts](C:\project\ess\apps\desktop\electron\services\connection-manager.ts)

结果是：

- 新增一个设备模块，不需要再去桌面首页重复写一套卡片元数据
- 中英文卡片内容可以直接跟随模块清单切换
- 后续连接能力和模块权限可以继续往同一套注册表上挂

### 3. Web / Server / Agent 共享同一套目录

当前已完成的接线：

- Web 端可读取统一模块目录
- Server 端已暴露模块元数据和模块路由占位
- Agent 已具备基础启动骨架，并可读取模块目录摘要

关键文件：

- [apps/web/src/App.tsx](C:\project\ess\apps\web\src\App.tsx)
- [apps/server/src/index.ts](C:\project\ess\apps\server\src\index.ts)
- [apps/agent/src/index.ts](C:\project\ess\apps\agent\src\index.ts)

### 4. 构建与打包治理

这轮还补了整仓构建基础设施，避免后面模块多了以后不好维护。

新增脚本：

- `scripts/run-group.mjs`
- `scripts/run-tsc.mjs`
- `scripts/clean.mjs`

作用：

- 分组构建共享包与业务模块
- 在 workspace 环境下稳定调用 TypeScript
- 统一清理构建产物

## 推荐开发约束

为了让这套结构真正长期可维护，建议按下面的边界执行：

- 设备协议、发现、驱动适配放 `agent` 或共享协议层，不放页面组件里
- 设备类型专有模型和流程放各自 `modules/*`
- 可复用 UI 组件放 `packages/ui` 或 `packages/ui-business`
- 应用壳只做装配，不承载具体设备业务规则

## 新增一个设备模块时怎么做

新增例如 `fire` 模块时，建议按以下步骤：

1. 新建 `modules/fire`
2. 按现有模块目录补齐 `manifest / models / services / store / workflows / pages / widgets / server / agent`
3. 在 `packages/module-catalog` 中注册该模块
4. 根据需要声明其支持的平台和共享能力
5. 让 desktop / web / server / agent 通过统一目录自动识别

这样新增设备类型时，不需要在四个应用里分别做一次硬接线。

## 下一步建议

当前这轮已经把“独立业务模块 + 共用注册与装配机制”的骨架落下来了。下一步建议按下面顺序继续：

1. 先把 `LocalEMS` 真正页面、状态、连接流程继续下沉到 `modules/localems`
2. 再把 `BMS / PCS` 按同样方式补齐
3. 然后把桌面端连接中心与 Agent 的真实协议调用打通
4. 最后再把 Web 和 Server 的模块菜单、权限、配置能力接到同一套模块清单
