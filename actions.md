# Lcrk 编辑器完善 — Action Checklist

> 每完成一个 Action，自查一次：✅ 构建通过、✅ 代码无 lint 报错、✅ 逻辑闭环

---

## Phase 1: 编辑器内容防抖持久化

### Action 1.1 — 后端：为文档添加 `content` 纯文本字段
- **文件**: `apps/api/src/document/schemas/doc.schema.ts`
- **改动**: 新增 `content: string` 字段（用于全文检索 + 正文备份）
- **自查**: Schema 变更不影响现有数据（新字段默认 `''` 即可）

### Action 1.2 — 后端：Controller / Service 支持 content 更新
- **文件**: `apps/api/src/document/document.service.ts`, `document.controller.ts`
- **改动**: `update()` 方法接受 `content` 字段；全文检索的 `$text` 索引改为同时覆盖 `title` 和 `content`
- **自查**: `PUT /api/documents/:id` 能接收 `{ content: "..." }`

### Action 1.3 — 前端：在 `useCollabEditor` 添加 onUpdate 防抖回调
- **文件**: `apps/web/src/hooks/useCollabEditor.ts`
- **改动**:
  1. 在 `useEditor` 的 `onUpdate` 回调里，获取当前编辑器的纯文本 `editor.getText()`
  2. 使用 `setTimeout`/`useRef` 自行实现 2s 防抖（避免多装依赖）
  3. 防抖结束后调用 `documentService.updateDocument(docId, { content })` 保存到后端
- **自查**: 打字停止 2 秒后，Network 面板有一个 PUT 请求，不应每次按键都发

### Action 1.4 — 自检构建
- 运行 `vite build` 确保前端无错
- 运行 `nest build` 确保后端无错

---

## Phase 2: 工具栏能力扩展

### Action 2.1 — 安装 TipTap 扩展
- **命令**: `pnpm add @tiptap/extension-link @tiptap/extension-text-align @tiptap/extension-highlight @tiptap/extension-underline @tiptap/extension-placeholder`
- **位置**: `apps/web`
- **自查**: `pnpm ls` 确认依赖装入

### Action 2.2 — 注册新扩展到 `useCollabEditor`
- **文件**: `apps/web/src/hooks/useCollabEditor.ts`
- **改动**: 在 `extensions` 数组里追加 Link, TextAlign, Highlight, Underline, Placeholder（配置 `请输入内容...`）
- **自查**: 编辑器应该能呈现占位符文案

### Action 2.3 — 扩展 `EditorToolbar` 按钮
- **文件**: `apps/web/src/components/editor/EditorToolbar.tsx`
- **改动**: 新增按钮区域：
  - 下划线 (Underline)
  - 高亮 (Highlight)
  - 链接 (Link) — 需弹出 prompt 输入 URL
  - 对齐方式（左/中/右）
- **自查**: 每个按钮都有正确 `isActive` 状态

### Action 2.4 — 扩展 `TipTapEditor` 样式
- **文件**: `apps/web/src/components/editor/TipTapEditor.tsx`
- **改动**: 追加 CSS：高亮背景色、链接下划线色、对齐样式、placeholder 样式
- **自查**: 写一段带高亮 + 链接的文字确认显示正常

### Action 2.5 — 自检构建
- 运行 `vite build` + `nest build`

---

## Phase 3: 收尾验证

### Action 3.1 — 端到端功能串联验证
1. 注册新账号 → 登录 → 进入首页
2. 新建文档 → 在编辑器中编写带格式的内容（标题、列表、高亮、链接）
3. 等 2 秒确认防抖保存触发
4. 刷新页面 → 确认内容仍在（来自 y-indexeddb）
5. 修改标题 → 返回首页 → 确认标题同步更新
6. 侧边栏新建文件夹 → 重命名 → 删除

### Action 3.2 — 更新 `TODO.md`
- 标记已消除的技术债
- 记录新发现的问题

---

**当前进度**: `[x]` Phase 1 + Phase 2 已完成，Phase 3 待用户手动验证
