## 1. 架构设计
单页前端项目（Frontend Only）。
```mermaid
graph TD
    User["用户 (Browser)"] --> Frontend["前端展示 (React + Vite)"]
    Frontend --> Static["静态资源托管 (GitHub Pages / Vercel 等)"]
```

## 2. 技术栈说明
- **前端框架**: React@18 + tailwindcss@3 + vite
- **状态管理**: 无 (纯展示) 或 zustand (如需复杂交互)
- **图标库**: lucide-react (矢量图标)
- **脚手架工具**: pnpm + vite-init

## 3. 路由定义
单页应用 (SPA)，不需要复杂路由，只包含 `/` 根路由。
| 路由 | 页面说明 |
|-------|---------|
| `/` | 个人主页，包含首屏、技能、项目、联系方式的所有内容 |

## 4. API 定义
纯静态展示页面，无后端 API 请求。

## 5. 服务端架构图
无。

## 6. 数据模型
无动态数据库，数据（如技能列表、项目配置）以本地静态常量形式配置于前端代码中。
