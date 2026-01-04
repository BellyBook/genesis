# cmd/

> L2 | 父级: /CLAUDE.md

程序入口点。

## 成员清单

- `api/main.go`: API 服务入口，初始化配置/数据库/服务组/路由

## 启动顺序

1. config.Load()
2. database.Init()
3. service.NewServiceGroup()
4. router.Setup()
5. http.Server.ListenAndServe()

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
