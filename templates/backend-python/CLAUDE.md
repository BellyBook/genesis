# python1 - FastAPI 后端服务

Python 3.13 + FastAPI + UV + SQLModel + PostgreSQL (asyncpg)

## 目录结构

```
python1/
├── app/                    # 应用核心代码
│   ├── db/                 # 数据库连接与会话管理
│   ├── models/             # SQLModel 数据库模型
│   ├── schemas/            # Pydantic 请求/响应模型
│   ├── router/             # API 路由模块
│   ├── utils/              # 工具函数
│   ├── config.py           # 配置中心
│   └── main.py             # FastAPI 应用入口
├── .env.dev                # 开发环境变量 (不提交)
├── local-run.sh            # 本地启动脚本
└── pyproject.toml          # 项目依赖配置
```

## 快速启动

```bash
# 1. 配置环境变量
cp .env.dev .env
# 编辑 .env 填入真实的数据库配置

# 2. 启动开发服务器
./local-run.sh

# 3. 访问 API 文档
open http://127.0.0.1:1234/docs
```

## 开发规范

- 路由模块放 `app/router/`，每个业务域一个文件
- 数据模型放 `app/models/`，使用 SQLModel
- 请求/响应模型放 `app/schemas/`
- 所有 API 响应使用 `BaseResp` 统一格式
- 每个 Python 文件必须包含 L3 头部注释

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
