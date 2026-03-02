# app/db/models/

> L2 | 父级: ../CLAUDE.md

SQLModel 数据库模型模块。

## 成员清单

```
__init__.py     : 模块入口
```

## 新增模型

1. 创建 `{entity}.py`
2. 继承 `SQLModel`，设置 `table=True`
3. 在 `__init__.py` 中导出

## 示例

```python
from sqlmodel import SQLModel, Field

class User(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    name: str
    email: str = Field(unique=True)
```

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
