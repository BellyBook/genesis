# internal/common/

> L2 | 父级: internal/CLAUDE.md

公共常量、错误码、业务异常结构。

## 成员清单

- `error.go`: 错误常量定义，错误码映射
- `biz_err.go`: BizErr 业务异常结构，Err/ErrWith 构造器

## 使用方式

```go
// 抛出简单错误
return common.Err(common.ErrUserNotFound)

// 抛出带参数错误
return common.ErrWith(common.ErrParameterRequired, common.KVPair{"field": "email"})
```

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
