# app/router/

> L2 | 父级: ../CLAUDE.md

API 路由模块，按业务域组织。

## 成员清单

```
__init__.py     : 路由聚合，挂载所有子路由到 api_router
login.py        : 登录相关接口 (/api/v1/login/*)
user.py         : 用户相关接口 (/api/v1/user/*)
```

## 路由结构

```
/                       → 根路由 (错误提示)
/api/v1/login/*         → 登录模块
/api/v1/user/*          → 用户模块
```

## 新增路由

1. 在此目录创建 `{domain}.py`
2. 定义 `router = APIRouter()`
3. 在 `__init__.py` 中 include_router

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
