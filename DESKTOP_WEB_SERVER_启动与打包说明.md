# ESS React 启动与打包说明

本文档适用于目录 `C:\code\ESS-react`。

## 1. 环境准备

- Node.js 已安装，并且可用 `corepack`
- 依赖已安装完成
- 推荐在项目根目录执行命令：

```powershell
Set-Location C:\code\ESS-react
```

## 2. 启动桌面端

桌面端为 `React + Electron`。

### 2.1 开发模式启动

在项目根目录执行：

```powershell
corepack pnpm dev:desktop
```

该命令会自动完成以下动作：

- 构建共享包 `@shared/contracts / sdk / ui / hmi`
- 启动桌面端 Vite 开发服务
- 启动 Electron 主进程
- 打开桌面端窗口

### 2.2 桌面端开发端口

- 桌面端前端开发服务：`http://localhost:5273`

### 2.3 直接运行已打包桌面端

如果已经完成桌面端打包，可直接运行：

```powershell
C:\code\ESS-react\apps\desktop\release-slim\win-unpacked\Unified HMI Platform.exe
```

注意：

- `win-unpacked` 需要整个目录一起保留
- 不能只拷贝其中一个 `.exe`

## 3. 启动 Web 端

Web 端为 `React + Vite`。

在项目根目录执行：

```powershell
corepack pnpm dev:web
```

Web 端开发地址：

- `http://localhost:4273`

## 4. 启动后端

后端为 `Fastify + TypeScript`。

在项目根目录执行：

```powershell
corepack pnpm dev:server
```

后端默认端口：

- `http://127.0.0.1:3000`

健康检查接口：

- `http://127.0.0.1:3000/health`

平台概要接口：

- `http://127.0.0.1:3000/api/platform/summary`

## 5. 推荐联调启动顺序

如果需要联调 Web 端和后端：

1. 先启动后端
2. 再启动 Web 端

如果需要联调桌面端：

1. 确认没有其他进程占用 `5273`
2. 启动桌面端 `corepack pnpm dev:desktop`

## 6. 桌面端打包

### 6.1 默认打包命令

在项目根目录执行：

```powershell
corepack pnpm dist:desktop
```

该命令会：

- 先构建共享包
- 再构建桌面端
- 最后调用 `electron-builder` 生成安装包

默认输出目录：

- `C:\code\ESS-react\apps\desktop\release`

主要产物：

- 安装包：

```powershell
C:\code\ESS-react\apps\desktop\release\Unified HMI Platform Setup 0.1.0.exe
```

- 免安装目录：

```powershell
C:\code\ESS-react\apps\desktop\release\win-unpacked
```

### 6.2 当前推荐的瘦身打包产物

当前已验证过更小的桌面端产物目录为：

```powershell
C:\code\ESS-react\apps\desktop\release-slim
```

主要产物：

- 安装包：

```powershell
C:\code\ESS-react\apps\desktop\release-slim\Unified HMI Platform Setup 0.1.0.exe
```

- 免安装目录：

```powershell
C:\code\ESS-react\apps\desktop\release-slim\win-unpacked
```

## 7. Web 端打包

如果只打 Web 端，可在项目根目录执行：

```powershell
corepack pnpm --filter @shared/contracts build
corepack pnpm --filter @shared/sdk build
corepack pnpm --filter @shared/ui build
corepack pnpm --filter @shared/hmi build
corepack pnpm --filter @app/web build
```

Web 端输出目录：

```powershell
C:\code\ESS-react\apps\web\dist
```

## 8. 后端构建

如果需要构建后端，可在项目根目录执行：

```powershell
corepack pnpm --filter @shared/contracts build
corepack pnpm --filter @app/server build
```

后端输出目录：

```powershell
C:\code\ESS-react\apps\server\dist
```

## 9. 常见问题

### 9.1 `5273` 端口被占用

说明已有桌面端 Vite 开发服务在运行。此时：

- 可以直接复用现有服务启动 Electron
- 或先关闭占用进程，再重新执行 `corepack pnpm dev:desktop`

### 9.2 安装包和 `win-unpacked` 发哪个

- 对外正式交付：发安装包 `.exe`
- 内部测试免安装运行：发整个 `win-unpacked` 文件夹或打成 zip 后再发

### 9.3 为什么不能只发 `win-unpacked` 里的 `.exe`

因为它依赖同目录下的：

- `resources`
- `locales`
- `.dll`
- `.pak`

所以必须整个目录一起交付。
