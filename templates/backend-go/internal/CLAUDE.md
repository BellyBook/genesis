# internal/

> L2 | 父级: /CLAUDE.md

核心业务代码（私有），不可被外部包导入。

## 成员清单

- `common/`: 公共常量、错误码、业务异常结构
- `config/`: 配置加载与类型定义
- `dto/`: 数据传输对象（请求/响应结构）
- `handler/`: HTTP 处理器层
- `middleware/`: Gin 中间件
- `model/`: GORM 数据模型
- `repository/`: 数据访问层
- `router/`: 路由注册
- `service/`: 业务逻辑层

## 分层职责

```
handler/  → 请求解析、参数校验、调用 service
service/  → 业务逻辑编排、调用 repository
repository/ → 数据访问、SQL 操作
model/    → GORM 模型定义
```

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
