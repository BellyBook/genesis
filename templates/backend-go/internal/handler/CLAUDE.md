# internal/handler/

> L2 | 父级: internal/CLAUDE.md

HTTP 处理器层。

## 成员清单

- `user_handler.go`: 用户相关 API 处理器

## Handler 标准写法

```go
func (h *Handler) Create(c *gin.Context) error {
    userID, err := base.MustAuth(c)
    if err != nil { return err }

    var req dto.CreateReq
    if err := base.MustBind(c, &req); err != nil { return err }

    result, err := h.service.Create(userID, req)
    if err != nil { return err }

    return base.OK(c, result)
}
```

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
