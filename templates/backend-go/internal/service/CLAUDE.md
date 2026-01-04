# internal/service/

> L2 | 父级: internal/CLAUDE.md

业务逻辑层。

## 成员清单

- `service_group.go`: ServiceGroup 服务组，统一管理所有业务服务
- `user_service.go`: 用户业务服务

## 设计原则

- 通过 ServiceGroup 依赖注入传递给 Handler
- 业务错误使用 common.Err/common.ErrWith 抛出
- 不直接操作数据库，通过 repository 层

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
