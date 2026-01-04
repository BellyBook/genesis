# app/db/

> L2 | 父级: ../CLAUDE.md

数据库连接与会话管理模块。

## 成员清单

```
__init__.py     : 模块入口
session.py      : 异步引擎，连接池配置，会话依赖注入 (SessionDep)
```

## 导出

- `async_engine`: SQLAlchemy 异步引擎实例
- `get_async_session`: 会话生成器
- `SessionDep`: FastAPI 依赖注入类型
- `test_connection`: 数据库连接测试

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
