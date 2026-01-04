# internal/middleware/

> L2 | 父级: internal/CLAUDE.md

Gin 中间件。

## 成员清单

- `wrap.go`: Handler 包装器，将 `func(*gin.Context) error` 转换为 `gin.HandlerFunc`
- `error_handler.go`: 全局错误处理器，捕获 panic 和 c.Error()
- `cors.go`: 跨域中间件

## 中间件链顺序

```go
r.Use(gin.Recovery())
r.Use(middleware.GlobalErrorHandler)
r.Use(middleware.CORS())
```

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
