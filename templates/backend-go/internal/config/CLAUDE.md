# internal/config/

> L2 | 父级: internal/CLAUDE.md

配置加载与类型定义。

## 成员清单

- `types.go`: Config 结构体定义
- `config.go`: Load() 加载逻辑，GlobalConfig 全局实例

## 配置加载顺序

1. `config.common.yaml` - 通用业务配置
2. `config.{env}.yaml` - 环境差异配置（覆盖通用）
3. 环境变量覆盖（部署场景）

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
