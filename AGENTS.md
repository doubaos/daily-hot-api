# AGENTS.md

适用于 `F:\OpenCode\daily-hot-api`。
目标：让代理按仓库真实现状工作，不猜命令，不虚构测试能力，不偏离现有返回结构。

## 仓库事实

- 项目：`dailyhot-api`
- 语言：TypeScript
- Node：`>=20`
- 包管理器：优先 `pnpm`
- 框架：`hono`
- HTTP：`axios`
- 缓存：`node-cache`，可选 `ioredis`
- 入口：`src/index.ts`
- 应用装配：`src/app.tsx`
- 路由注册：`src/registry.ts`

## 规则来源

- `package.json`
- `eslint.config.js`
- `.prettierrc.js`
- `tsconfig.json`
- `src/index.ts`
- `src/app.tsx`
- `src/config.ts`
- `src/registry.ts`
- `src/types.d.ts`
- `src/utils/getData.ts`
- `src/utils/logger.ts`
- `src/routes/*.ts`

## 额外规则文件状态

- 未发现 `.cursorrules`
- 未发现 `.cursor/rules/`
- 未发现 `.github/copilot-instructions.md`
- 未发现既有仓库级 `AGENTS.md`
- 所以本文件就是主要 agent 约束

## 常用命令

- 安装依赖：`pnpm install`
- 开发：`pnpm dev`
- 开发（保留缓存）：`pnpm dev:cache`
- 构建：`pnpm build`
- 启动：`pnpm start`
- 格式化：`pnpm format`
- Lint：`pnpm lint`

## 测试与单测

- 当前仓库没有自动化测试体系
- `package.json` 没有 `test` 脚本
- 未发现 `*.test.*`
- 未发现 `*.spec.*`
- `tsconfig.json` 排除了 `*.test.*`
- 不要运行 `pnpm test`
- 不要声称支持单测
- 当前不存在“单个测试文件”命令
- 若用户要求单测，明确说明：当前只能用 `pnpm build`、`pnpm lint`、手动接口请求代替

## 推荐验证顺序

1. `pnpm build`
2. `pnpm lint`
3. 如影响运行时，再执行 `pnpm dev` 或 `pnpm start`
4. 手动请求受影响接口
   示例：`pnpm build && pnpm lint`，然后请求 `http://127.0.0.1:6688/bilibili`

## 代码组织

- `src/index.ts`：启动服务
- `src/app.tsx`：中间件、首页、错误页、静态资源
- `src/registry.ts`：动态发现并注册 `src/routes/`
- `src/routes/*.ts`：一文件一个榜单来源
- `src/utils/`：请求、缓存、日志、RSS、时间等工具
- `src/types.d.ts`：共享类型

## 导入与模块规则

- 本项目使用 ESM
- 本地导入必须带 `.js` 后缀
- 类型导入优先 `import type`
- 不要为了“整理导入”重排整个文件
- 参考写法：`import type { RouterData } from "../types.js";`
- 参考写法：`import { get } from "../utils/getData.js";`

## 格式化规则

- 以 `.prettierrc.js` 为准
- 双引号
- 分号
- `tabWidth: 2`
- `trailingComma: "all"`
- `printWidth: 100`
- 仓库有少量历史格式不一致；新改动尽量贴合配置，但不要只为格式重写整文件

## TypeScript 规则

- 以 `tsconfig.json` 为准
- `strict: true`
- `moduleResolution: "Bundler"`
- `target: "ESNext"`
- JSX 走 `hono/jsx`
- 不要用 `any`
- 不要用 `@ts-ignore`
- 不要用 `@ts-expect-error`
- 优先复用 `src/types.d.ts` 现有类型
- 返回结构尽量贴合 `RouterData`、`RouterResType`、`ListItem`

## 命名规则

- 路由文件：小写或 kebab-case，如 `zhihu.ts`、`zhihu-daily.ts`
- 变量和函数：camelCase，如 `handleRoute`
- 类型和接口：PascalCase，如 `RouterData`
- 环境变量：全大写，如 `CACHE_TTL`
- 新增榜单文件放在 `src/routes/<name>.ts`
- 路由名应与 URL path 保持一致

## 路由实现模式

- 大多数路由文件都会导出 `handleRoute`
- 常见流程：读取 `c.req.query()` → 调 `getList(...)` → 组装 `RouterData` → 返回稳定字段
- 稳定字段通常包括：`name`、`title`、`type`、`total`
- 新增列表项时尽量提供：`id`、`title`、`url`、`mobileUrl`
- 有可能时再补 `desc`、`cover`、`author`、`hot`、`timestamp`

## 错误处理与日志

- 仓库现状是：记录日志后继续抛出，或交给全局错误处理
- `src/utils/getData.ts` 请求失败会 `logger.error(...)` 后 `throw error`
- `src/app.tsx` 使用 `app.onError(...)` 处理全局错误
- `src/utils/logger.ts` 在文件日志失败时降级到控制台
- 不要吞异常
- 不要写空 `catch {}`
- 能降级就降级并记日志
- 不能恢复就继续抛出
- 不要打印 cookie、密码、凭据

## 配置与环境变量

- 配置集中在 `src/config.ts`
- 不要把 `process.env.X` 散落到业务代码里
- 新环境变量顺序：先改 `.env.example`，再改 `Config` 类型，再改读取逻辑和默认值
- 现有重要配置：`PORT`、`CACHE_TTL`、`REQUEST_TIMEOUT`、`REDIS_*`、`RSS_MODE`、`USE_LOG_FILE`、`ZHIHU_COOKIE`

## 请求与缓存

- 外部请求优先复用 `src/utils/getData.ts`
- 不要重复造请求与缓存逻辑
- `noCache` 是已有公共行为，不要破坏
- Redis 不可用时要允许退回内存缓存

## 修改策略

- 先读相邻 route、工具函数、共享类型，再动手
- 优先做小而集中的改动
- 修 bug 时不要顺手重构无关代码
- 新增榜单时优先模仿最相近的 route 文件
- 改公共工具或类型前，先评估波及范围

## 完成前检查

- `pnpm build` 是否通过
- `pnpm lint` 的失败是否为仓库既有问题
- 若改了接口行为，至少手动请求一个受影响接口
- 没有新增未使用变量、错误导入路径或明显格式漂移

## 当前仓库已知事实

- 当前仓库可以成功 `pnpm build`
- 当前 `pnpm lint` 有 2 个既有报错，agent 需要区分新增问题与存量问题
- 当前没有自动化测试体系
- 当前没有 Cursor / Copilot 专用规则文件

一句话原则：先读真实代码，再做最小改动；不要猜，不要虚构测试命令，不要偏离现有返回结构。
