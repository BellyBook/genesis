# app/dto/

> L2 | 父级: ../CLAUDE.md

Pydantic DTO (Data Transfer Object) 模块，定义请求/响应模型。

## 成员清单

```
__init__.py     : 模块入口
base_resp.py    : 统一响应模型 BaseResp，支持泛型
```

## 使用示例

```python
from app.dto.base_resp import BaseResp

# 成功响应
return BaseResp.success(data={"id": 1}, message="创建成功")

# 错误响应
return BaseResp.error(code=404, message="资源不存在")
```

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
