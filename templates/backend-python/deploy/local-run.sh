#!/bin/bash
# [INPUT]: 依赖 ../.env.dev 环境变量，依赖 ../app/main.py 入口
# [OUTPUT]: 启动本地开发服务器
# [POS]: 本地开发启动脚本
# [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md

# 切换到项目根目录
cd "$(dirname "$0")/.." || exit 1

set -a
source .env.dev
set +a

uv run fastapi dev app/main.py --host 127.0.0.1 --port $PORT
