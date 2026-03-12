# Lcrk 项目 MVP 优化方案

> 目标：先跑通核心功能，保留扩展性
> 优先级：富文本编辑器 > 协同编辑 > API设计
> 时间：2-3 周完成 MVP

---

## 🎯 MVP 核心功能范围

### Must Have（必须有）
- [x] 项目能一键启动
- [x] 富文本编辑器（基础功能）
- [x] 文档 CRUD（增删改查）
- [x] 目录树管理
- [x] 用户登录/注册
- [x] 基础 API 设计

### Nice to Have（有更好）
- [ ] Markdown 支持
- [ ] 本地自动保存
- [ ] 基础搜索

### Future（后续迭代）
- [ ] 实时协同编辑
- [ ] 主题切换
- [ ] 高级编辑器功能
- [ ] UI 优化

---

## 📅 实施计划

### Week 1: 基础设施 + 编辑器基础

#### Day 1-2: 一键启动
- [ ] 添加 `docker-compose.yml`（MongoDB）
- [ ] 添加 `pnpm dev:all` 脚本
- [ ] 修复当前启动问题
- [ ] 添加 `.env.example` 模板

#### Day 3-4: 富文本编辑器核心
- [ ] 检查 TipTap 配置
- [ ] 添加基础工具栏（粗体/斜体/标题/列表）
- [ ] 实现编辑器页面
- [ ] 本地自动保存（LocalStorage）

#### Day 5: API 设计 - 文档模块
- [ ] 设计 Document API（RESTful）
- [ ] 实现基础 CRUD
- [ ] 添加 DTO 验证
- [ ] 测试接口

### Week 2: 目录 + 用户系统

#### Day 1-2: 目录树 API
- [ ] 设计 Directory API
- [ ] 实现目录 CRUD
- [ ] 目录-文档关联
- [ ] 拖拽排序（可选）

#### Day 3-4: 用户认证
- [ ] 完善 JWT 认证
- [ ] 注册/登录 API
- [ ] 前端登录页面
- [ ] 权限中间件

#### Day 5: 前后端联调
- [ ] 连接编辑器与 API
- [ ] 实现保存/读取文档
- [ ] 基础错误处理

### Week 3: 完善 + 扩展准备

#### Day 1-2: 编辑器增强
- [ ] Markdown 导入/导出
- [ ] 代码块支持
- [ ] 图片上传

#### Day 3-4: 扩展性设计
- [ ] 插件系统架构
- [ ] 文档版本预留字段
- [ ] 协同编辑预留接口
- [ ] API 文档（Swagger）

#### Day 5: 测试 + 文档
- [ ] 核心功能测试
- [ ] 部署文档
- [ ] 开发文档

---

## 🔧 具体实施清单

### 1. 一键启动（本周先做）

#### 添加 docker-compose.yml
```yaml
version: '3.8'
services:
  mongodb:
    image: mongo:7
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db
  
  api:
    build: ./apps/api
    ports:
      - "3001:3001"
    depends_on:
      - mongodb
    environment:
      - MONGO_URI=mongodb://mongodb:27017/lcrk
  
  web:
    build: ./apps/web
    ports:
      - "5173:5173"
    depends_on:
      - api

volumes:
  mongo_data:
```

#### 添加启动脚本
```json
// package.json scripts
{
  "dev:all": "docker-compose up -d && turbo run dev",
  "dev:db": "docker-compose up -d mongodb",
  "dev:api": "cd apps/api && pnpm dev",
  "dev:web": "cd apps/web && pnpm dev"
}
```

### 2. 富文本编辑器优化

当前问题：
- 需要检查 TipTap 是否正确配置
- 缺少工具栏
- 需要接入保存 API

需要做的：
- [ ] 完善 TipTap 配置
- [ ] 添加 EditorToolbar 组件
- [ ] 实现自动保存
- [ ] 接入后端 API

### 3. API 设计规范

#### RESTful API 设计
```
# 文档 API
GET    /api/documents           # 列表
POST   /api/documents           # 创建
GET    /api/documents/:id       # 详情
PUT    /api/documents/:id       # 更新
DELETE /api/documents/:id       # 删除

# 目录 API
GET    /api/directories         # 目录树
POST   /api/directories         # 创建目录
PUT    /api/directories/:id     # 更新
DELETE /api/directories/:id     # 删除

# 用户 API
POST   /api/auth/register       # 注册
POST   /api/auth/login          # 登录
GET    /api/auth/me             # 当前用户
```

### 4. 扩展性预留

#### 数据库预留字段
```typescript
// Document Schema 预留
{
  // 基础字段
  title: string;
  content: any;           // Yjs 二进制数据（现在存 HTML/JSON）
  
  // 版本控制预留
  version: number;        // 文档版本
  parentVersion: string;  // 父版本ID
  
  // 协同编辑预留
  collaborators: string[]; // 协作者列表
  lockBy: string;         // 当前编辑者
  
  // 权限预留
  visibility: 'public' | 'private' | 'shared';
  permissions: any;       // 详细权限
}
```

#### API 预留接口
```typescript
// 协同编辑 WebSocket 预留
@WebSocketGateway()
class CollabGateway {
  // 预留：加入文档房间
  @SubscribeMessage('join-document')
  handleJoin(client: Socket, documentId: string) {
    // MVP 阶段返回提示：功能开发中
  }
  
  // 预留：协同更新
  @SubscribeMessage('collab-update')
  handleUpdate(client: Socket, data: any) {
    // MVP 阶段返回提示：功能开发中
  }
}
```

---

## 📋 本周立即执行（你确认后开始）

### 任务 1: 让项目跑起来
- [ ] 删除 node_modules 重新安装
- [ ] 添加 docker-compose.yml
- [ ] 修复启动问题
- [ ] 测试一键启动

### 任务 2: 检查编辑器状态
- [ ] 查看当前 TipTap 配置
- [ ] 列出已安装插件
- [ ] 测试编辑器功能
- [ ] 确定需要添加的功能

### 任务 3: 设计 API 接口
- [ ] 确定数据模型
- [ ] 设计 RESTful API
- [ ] 添加 DTO 验证
- [ ] 写接口文档

---

## 🤔 需要你确认

1. **本周先做哪个？**
   - [ ] A: 让项目跑起来（Docker + 启动脚本）
   - [ ] B: 先检查编辑器状态
   - [ ] C: 先做 API 设计
   - [ ] D: 三个一起做

2. **编辑器功能优先级？**
   - [ ] 基础工具栏（粗体/斜体/标题）
   - [ ] Markdown 支持
   - [ ] 代码块
   - [ ] 图片上传

3. **API 认证方式？**
   - [ ] JWT Token
   - [ ] Session Cookie
   - [ ] GitHub OAuth

---

确认后我立即开始实施！
