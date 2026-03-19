# `apps/web`

`dailyhot-api` 的独立前端应用，基于 Vite + React + TypeScript 构建，不改动后端现有首页与 API 路由行为。

## 功能

- 读取 `GET /all` 作为来源目录入口
- 默认请求 `weibo`、`qq-news`、`ithome`、`juejin` 四个真实接口
- 提供混合精选流，以及新闻、社交、IT/技术三个频道分组
- 支持加载、错误、空状态与字段缺省兜底展示
- API 地址通过环境变量配置，默认指向 `http://127.0.0.1:6688`

## 开发

```bash
cd apps/web
pnpm install
pnpm dev
```

## 构建

```bash
cd apps/web
pnpm build
```

## 环境变量

复制 `.env.example` 为 `.env` 后按需修改：

```bash
VITE_API_BASE_URL=http://127.0.0.1:6688
```

## 说明

- 该前端与后端解耦，可单独部署
- 未修改根项目 `src/app.tsx`、`src/views/Home.tsx` 或现有 API 实现
