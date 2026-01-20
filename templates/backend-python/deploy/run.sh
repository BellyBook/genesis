#!/bin/bash
# [INPUT]: 依赖 docker-compose.yml 和 docker-compose.dev.yml
# [OUTPUT]: 启动 Docker 容器
# [POS]: Docker 启动脚本，支持开发/生产模式
# [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md

set -e

# 切换到 deploy 目录
cd "$(dirname "$0")"

usage() {
    echo "Usage: $0 [dev|prod] [options]"
    echo ""
    echo "Commands:"
    echo "  dev     启动开发环境（热更新）"
    echo "  prod    启动生产环境"
    echo ""
    echo "Options:"
    echo "  --build    重新构建镜像并启动"
    echo "  --force    强制部署（先删旧容器再重建）"
    echo "  --down     停止并移除容器"
    echo "  --logs     查看日志"
    echo ""
    echo "Examples:"
    echo "  $0 dev              # 启动开发环境"
    echo "  $0 dev --build      # 重新构建并启动"
    echo "  $0 dev --force      # 强制部署（删旧建新）"
    echo "  $0 prod --down      # 停止生产环境"
    echo "  $0 dev --logs       # 查看日志"
}

MODE=${1:-dev}
ACTION=${2:-up}

case $MODE in
    dev)
        COMPOSE_FILE="docker-compose.dev.yml"
        ENV_FILE="../.env.dev"
        ;;
    prod)
        COMPOSE_FILE="docker-compose.yml"
        ENV_FILE="../.env"
        ;;
    -h|--help)
        usage
        exit 0
        ;;
    *)
        echo "Error: Unknown mode '$MODE'"
        usage
        exit 1
        ;;
esac

# 加载环境变量（让 docker-compose 的 ${VAR} 能读到）
if [ -f "$ENV_FILE" ]; then
    set -a
    source "$ENV_FILE"
    set +a
fi

case $ACTION in
    --build)
        docker compose -f "$COMPOSE_FILE" up --build
        ;;
    --force)
        docker compose -f "$COMPOSE_FILE" down --rmi local --volumes --remove-orphans
        docker compose -f "$COMPOSE_FILE" up --build
        ;;
    --down)
        docker compose -f "$COMPOSE_FILE" down
        ;;
    --logs)
        docker compose -f "$COMPOSE_FILE" logs -f
        ;;
    *)
        docker compose -f "$COMPOSE_FILE" up
        ;;
esac
