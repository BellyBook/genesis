# internal/router/

> L2 | 父级: internal/CLAUDE.md

路由注册。

## 成员清单

- `router.go`: Setup() 路由配置，中间件链，API 路由组

## 路由注册方式

```go
api := r.Group("/api/v1")
{
    userHandler := handler.NewUserHandler(svc.UserService)
    api.GET("/user/profile/detail", middleware.Wrap(userHandler.GetProfile))
}
```

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
