# deploy/

> L2 | 父级: ../CLAUDE.md

部署配置模块，包含容器化和本地启动脚本。

## 成员清单

```
Dockerfile              : 多阶段构建，Python 3.13 + uv 0.9.4
docker-compose.yml      : 生产环境编排，代码打包进镜像
docker-compose.dev.yml  : 开发环境编排，热更新，挂载源码
run.sh                  : Docker 启动脚本，支持 dev/prod 模式
local-run.sh            : 本地开发启动脚本（不用 Docker）
```

注意：`.dockerignore` 在项目根目录，因为 docker build context 是根目录。

## 使用方式

```bash
# 本地开发（不用 Docker）
./deploy/local-run.sh

# Docker 开发（热更新）
./deploy/run.sh dev
./deploy/run.sh dev --build    # 重新构建
./deploy/run.sh dev --force    # 强制部署（删除旧容器/镜像/卷，重新构建）
./deploy/run.sh dev --down     # 停止
./deploy/run.sh dev --logs     # 查看日志

# Docker 生产
./deploy/run.sh prod
./deploy/run.sh prod --build   # 重新构建
./deploy/run.sh prod --force   # 强制部署
./deploy/run.sh prod --down    # 停止
```

## docker-compose 配置

```yaml
name: your-name                    # 项目名称（影响网络、卷的命名前缀）
container_name: your-container-name  # 容器名称
```

端口、环境变量等配置从 `.env.dev`（开发）或 `.env`（生产）读取。

## Dockerfile 多阶段说明

| 阶段 | 用途 | 包含 uv | 使用场景 |
|------|------|---------|----------|
| builder | 构建依赖 | 是 | docker-compose.dev.yml (target: builder) |
| 最终阶段 | 运行服务 | 否 | docker-compose.yml / docker run |

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
