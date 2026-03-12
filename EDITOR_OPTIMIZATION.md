# 编辑器优化实施计划

## Phase 1: Markdown + 图片上传（今天完成）

### 步骤 1: 安装依赖
```bash
cd apps/web
pnpm add @tiptap/extension-markdown @tiptap/extension-image
```

### 步骤 2: 更新 useCollabEditor.ts
添加 Markdown 和图片扩展

### 步骤 3: 更新 EditorToolbar.tsx
添加图片上传按钮

### 步骤 4: 实现图片上传服务
对接后端 API

## Phase 2: 代码块高亮 + 表格（明天）

### 代码块高亮
- 安装 lowlight
- 配置语言选择
- 添加复制按钮

### 表格
- 安装 table 扩展
- 添加表格工具栏
- 实现表格操作

## Phase 3: 目录大纲（后天）

- 提取文档标题结构
- 右侧目录组件
- 滚动同步

---

确认后开始实施 Phase 1？
