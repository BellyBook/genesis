# go-project - Go Gin + GORM API 服务

Go 1.24 + Gin + GORM + PostgreSQL + Zap + Mage

## 目录结构

```
.
├── cmd/                          # 入口点
│   └── api/                      # API 服务入口
├── internal/                     # 核心业务（私有）
│   ├── common/                   # 公共常量/错误码/业务异常
│   ├── config/                   # 配置加载
│   ├── dto/                      # 请求/响应数据结构
│   ├── handler/                  # HTTP 处理器
│   ├── middleware/               # 中间件
│   ├── model/                    # GORM 数据模型
│   ├── repository/               # 数据访问层
│   ├── router/                   # 路由注册
│   └── service/                  # 业务逻辑层
├── pkg/                          # 公共工具（可复用）
│   ├── base/                     # Handler 基础工具
│   ├── database/                 # 数据库连接
│   └── response/                 # 统一响应
├── configs/                      # 配置文件
├── locales/                      # i18n 翻译文件
├── magefile.go                   # Mage 构建脚本
└── go.mod
```

## 配置文件

- `configs/config.common.yaml` - 公共配置（业务规则）
- `configs/config.dev.yaml` - 开发环境
- `configs/config.staging.yaml` - 预发布环境
- `configs/config.prod.yaml` - 生产环境

## 架构铁律

### 错误处理

```
Handler return err → c.Error() → GlobalErrorHandler → i18n翻译 → JSON响应
```

### 分层架构

```
Handler → Service → Repository → Model
```

### HTTP 方法

- `GET` 无参数，`POST` 有参数
- 禁止 `PUT`/`DELETE`/路径参数

### API 命名规范

```
POST /{resource}/create   # 创建
POST /{resource}/list     # 列表
GET  /{resource}/detail   # 详情 (无参数)
POST /{resource}/detail   # 详情 (有参数)
POST /{resource}/update   # 更新
POST /{resource}/delete   # 删除
```

### 统一响应格式

```json
{
  "code": 200,
  "message": "操作成功",
  "data": {},
  "timestamp": "..."
}
```

## 运行命令

```bash
# 开发运行
mage run
# 或
go run ./cmd/api

# 构建
mage build

# 生成文档
mage docs
```

## 环境变量

- `GO_ENV` - 环境选择 (development/staging/production)
- `DB_HOST` - 数据库主机
- `DB_PASSWORD` - 数据库密码

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
