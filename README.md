# 进两步教育 · 业务管理系统 (静态原型)

TwoMoreSteps Academy — Education business management system. This is the
**static, mock-data prototype** covering the full business workflow from the
flowchart: 获客 → 转化 → 服务 → 续费/结课.

> 演示阶段：所有数据为内置假数据 (mock)，按钮与表单为静态占位。后续接入后端
> (建议 Prisma + PostgreSQL) 与登录/权限即可上线。

## 技术栈 / Stack

| 层 | 选型 |
|---|---|
| 框架 | Next.js 16 (App Router) + React 19 + TypeScript |
| 样式 | Tailwind CSS v4 |
| 图标 | lucide-react |
| 国际化 | 轻量自建 Context (中文 / English 一键切换) |
| 测试 | Vitest + Testing Library (jsdom) |

## 命令 / Commands

```bash
npm run dev        # 本地开发 http://localhost:3000
npm run build      # 生产构建
npm run start      # 运行生产构建
npm test           # 运行单元测试 (Vitest)
npm run typecheck  # TypeScript 类型检查
```

## 页面 / Pages

| 路由 | 说明 | 对应流程阶段 |
|---|---|---|
| `/` | 工作台：KPI、转化漏斗、续费预警、最近跟进、近期试听 | 全局 |
| `/process` | 业务流程图：可点击节点查看说明，含闭环说明 | 全部 4 阶段 |
| `/leads`, `/leads/[id]` | 线索管理 + 跟进记录时间线 | 获客 / 转化 |
| `/trials` | 试听管理：预约 / 排课 / 结果 | 转化 |
| `/students`, `/students/[id]` | 学员档案 + 课时进度 + 教学服务记录 | 服务 |
| `/renewals` | 续费预警看板 (正常 / 预警 / 紧急) | 续费 / 结课 |

## 目录结构 / Structure

```
src/
  app/                 # 路由与页面 (App Router)
  components/
    layout/            # 侧边栏、顶栏、Logo (AppShell)
    ui/                # 通用组件 (Card / Badge / Stat / Table) 与业务徽章
  lib/
    types.ts           # 领域模型 (Lead / Trial / Student / Renewal)
    i18n/              # 中英词典 + LanguageProvider
    mock/              # 假数据 (data.ts) 与流程定义 (flow.ts)
    utils.ts           # 货币/日期等工具
```

## 后续路线 / Next steps

1. 接入数据库与 API (Prisma + PostgreSQL)，将 `lib/mock` 替换为真实查询。
2. 登录与角色权限 (主管 / CC / 教务 / 班主任)。
3. 表单写操作：录入线索、分配 CC、排课、缴费签约、续费/结课。
4. 续费预警的定时任务与消息通知。
