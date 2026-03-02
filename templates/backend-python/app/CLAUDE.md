# app/

> L2 | 父级: ../CLAUDE.md

FastAPI 应用核心模块。

## 成员清单

```
__init__.py     : 模块入口
config.py       : 配置中心，环境变量加载，数据库 URI 构建
main.py         : FastAPI 应用实例，生命周期管理，中间件配置
```

## 子模块

```
db/             : 数据库连接池、会话管理、ORM 模型
dto/            : Pydantic DTO，请求/响应模型
router/         : API 路由，按业务域组织
utils/          : 通用工具函数
```

## 依赖关系

```
main.py
  ├── config.py (config)
  ├── db/session.py (test_connection)
  ├── router/__init__.py (api_router)
  └── utils/log.py (logger)

config.py
  └── utils/log.py (logger)

router/*
  ├── dto/base_resp.py (BaseResp)
  └── db/session.py (SessionDep)
```

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
