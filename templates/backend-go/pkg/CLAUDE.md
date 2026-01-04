# pkg/

> L2 | 父级: /CLAUDE.md

公共工具包（可复用），可被外部包导入。

## 成员清单

- `base/handler.go`: Handler 基础工具函数，MustAuth/MustBind/OK
- `database/database.go`: 数据库连接管理，Init/Close
- `response/response.go`: 统一响应封装，Success/Custom

## 设计原则

- 无业务逻辑依赖
- 可独立测试
- 可跨项目复用

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
