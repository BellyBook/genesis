# python1 - FastAPI 后端服务

Python 3.13 + FastAPI + UV + SQLModel + PostgreSQL (asyncpg)

## 目录结构

```
python1/
├── app/                    # 应用核心代码
│   ├── db/                 # 数据库连接与会话管理
│   │   └── models/         # SQLModel 数据库模型
│   ├── dto/                # Pydantic DTO，请求/响应模型
│   ├── router/             # API 路由模块
│   ├── utils/              # 工具函数
│   ├── config.py           # 配置中心
│   └── main.py             # FastAPI 应用入口
├── .env.dev                # 开发环境变量 (不提交)
├── deploy/                 # 部署脚本（详见 deploy/CLAUDE.md）
│   ├── run.sh              # Docker 启动脚本（dev/prod 模式）
│   └── local-run.sh        # 本地启动脚本（不用 Docker）
└── pyproject.toml          # 项目依赖配置
```

## 快速启动

```bash
# 1. 配置环境变量
cp .env.dev .env
# 编辑 .env 填入真实的数据库配置

# 2a. 本地启动（不用 Docker）
./deploy/local-run.sh

# 2b. Docker 启动
./deploy/run.sh dev          # 开发模式（热更新）
./deploy/run.sh prod         # 生产模式

# 3. 访问 API 文档
open http://127.0.0.1:12345/docs
```

## 开发规范

- 路由模块放 `app/router/`，每个业务域一个文件
- 数据模型放 `app/db/models/`，使用 SQLModel
- DTO 放 `app/dto/`，定义请求/响应模型
- 所有 API 响应使用 `BaseResp` 统一格式
- 所有日志输出使用 `from app.utils.log import logger`，禁止使用 `print`
- 每个 Python 文件必须包含 L3 头部注释

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
