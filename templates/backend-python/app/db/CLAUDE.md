# app/db/

> L2 | 父级: ../CLAUDE.md

数据库模块，包含连接管理与 ORM 模型。

## 成员清单

```
__init__.py     : 模块入口
session.py      : 异步引擎，连接池配置，会话依赖注入 (SessionDep)
```

## 子目录

```
models/         : SQLModel ORM 模型定义
```

## 导出

- `async_engine`: SQLAlchemy 异步引擎实例
- `get_async_session`: 会话生成器
- `SessionDep`: FastAPI 依赖注入类型
- `test_connection`: 数据库连接测试

## 依赖

```
session.py
  ├── ../config.py (config)
  └── ../utils/log.py (logger)
```

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
