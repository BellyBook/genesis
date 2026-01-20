# syntax=docker/dockerfile:1
# [INPUT]: 依赖 pyproject.toml 和 uv.lock 定义的依赖
# [OUTPUT]: 对外提供 FastAPI 应用容器镜像
# [POS]: 容器化部署配置，生产环境入口
# [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md

# ============================================================================
#  构建阶段：安装依赖
# ============================================================================

FROM python:3.13-slim-bookworm AS builder

WORKDIR /app

# 安装 uv
COPY --from=ghcr.io/astral-sh/uv:0.9.4 /uv /usr/local/bin/uv

# 复制依赖文件
COPY pyproject.toml uv.lock ./

# 安装依赖（不安装项目本身）
RUN uv sync --frozen --no-install-project --no-dev

# 复制源码
COPY . .

# 安装项目
RUN uv sync --frozen --no-dev


# ============================================================================
#  运行阶段：精简镜像
# ============================================================================

FROM python:3.13-slim-bookworm

WORKDIR /app

# 从构建阶段复制虚拟环境
COPY --from=builder /app/.venv /app/.venv
COPY --from=builder /app .

# 设置 PATH
ENV PATH="/app/.venv/bin:$PATH"

# 启动命令
CMD uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}
