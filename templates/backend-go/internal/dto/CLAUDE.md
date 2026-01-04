# internal/dto/

> L2 | 父级: internal/CLAUDE.md

数据传输对象（请求/响应结构）。

## 成员清单

- `base_dto.go`: BaseResponse 统一响应、BasePageRequest 分页请求、响应构造器

## 响应码

```go
CodeSuccess      = 200
CodeCreated      = 201
CodeBadRequest   = 400
CodeUnauthorized = 401
CodeNotFound     = 404
CodeServerError  = 500
```

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
