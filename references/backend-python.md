# FastAPI + UV + SQLModel 初始化指南

## 一、项目初始化

### 1. 使用 uv 初始化项目

```bash
uv init --python 3.13
uv venv --python 3.13
```

### 2. 添加依赖

```bash
uv add fastapi "fastapi[standard]" python-dotenv pydantic-settings sqlmodel asyncpg greenlet
```

### 3. 删除初始化自带的 main.py

```bash
rm main.py
```

### 4. 复制项目代码

从模板复制代码和配置文件（排除 `__pycache__` 缓存）：

```bash
rsync -av --exclude='__pycache__' ~/.claude/skills/genesis/templates/backend-python/app .
rsync -av --exclude='__pycache__' ~/.claude/skills/genesis/templates/backend-python/deploy .
cp ~/.claude/skills/genesis/templates/backend-python/.env.dev .
cp ~/.claude/skills/genesis/templates/backend-python/.env.prod .
cp ~/.claude/skills/genesis/templates/backend-python/CLAUDE.md .
```

> 确保 `.env.dev` 和 `.env.prod` 已添加到 `.gitignore`，不要上传到仓库。根据实际情况修改数据库连接信息。

目录结构如下：

```
├── app/                    # 应用核心代码
│   ├── __init__.py
│   ├── main.py             # FastAPI 应用入口
│   ├── config.py           # 配置中心
│   ├── db/                 # 数据库连接与会话管理
│   │   └── models/         # SQLModel 数据库模型
│   ├── dto/                # Pydantic DTO，请求/响应模型
│   ├── router/             # API 路由模块
│   └── utils/              # 工具函数
│
└── deploy/                 # 部署脚本
    ├── Dockerfile
    ├── docker-compose.yml
    ├── docker-compose.dev.yml
    ├── run.sh              # Docker 启动脚本
    └── local-run.sh        # 本地启动脚本
```

---

## 二、初始化完成检查

- [ ] 所有文件无乱码
- [ ] 检阅 L1/L2/L3 文档，保证分形初始化

完成后等待下一步指令。
