# MVP 阶段 TODO 与已知问题追踪

> 用于记录在开发 MVP 版本过程中遇到的技术陷阱、非阻塞性 Bug，以及需要在后续重构优化的技术债。

## 待办事项 (TODO)
- [ ] `apps/api` Auth 模块密码需要使用 `bcrypt` 做 hash（当前明文存储，仅限开发阶段）
- [ ] `apps/api` JWT_SECRET 需从环境变量注入（当前使用硬编码 fallback）
- [ ] `apps/web` 登录页表单需接入真实 API 和表单校验
- [ ] `apps/api` 生产环境需要配置 CORS 白名单（当前 `origin: '*'`）

## 已知问题 (Known Issues / Bugs)
- [ ] 暂无

## 技术债与优化点 (Tech Debt & Refactor)
- [ ] `packages/shared` 目前仅通过源码直接引用（`main: src/index.ts`），后续如需独立发包需添加构建步骤
- [ ] `apps/api` Collab Gateway 的 rooms Map 是内存级的，多实例部署需迁移到 Redis Adapter
- [ ] `apps/web` 打包后单 chunk 811KB，需配置 `manualChunks` 对 TipTap/Yjs 做代码分割
