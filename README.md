# 通途平台 MCP Server

通途平台（TongTu Platform）工程实施管理系统的 Model Context Protocol (MCP) 服务器。

## 概述

本 MCP 服务器提供了与通途平台 API 的集成，支持以下功能：

- **应用信息管理** - 获取应用信息、分组、工作表列表
- **工作表操作** - 查询、新增、更新、删除工作表数据
- **角色管理** - 创建、删除角色，添加/移除角色成员
- **选项集管理** - 新增、获取、编辑、删除选项集
- **业务流程** - 发起采购任务等业务操作

## 安装

```bash
npm install
npm run build
```

## 配置

### 环境变量

| 变量名 | 必填 | 说明 |
|--------|------|------|
| `TONGTU_APP_KEY` | 是 | 应用 Key |
| `TONGTU_SIGN` | 是 | 签名 |
| `TONGTU_BASE_URL` | 否 | API 基础 URL，默认为 `https://ztoa.egova.com.cn` |

### 在 Claude Desktop 中配置

编辑 Claude Desktop 配置文件：

**macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
**Windows**: `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "tongtu-platform": {
      "command": "node",
      "args": ["/path/to/tongtu-platform/dist/index.js"],
      "env": {
        "TONGTU_APP_KEY": "your-app-key",
        "TONGTU_SIGN": "your-sign",
        "TONGTU_BASE_URL": "https://ztoa.egova.com.cn"
      }
    }
  }
}
```

### 在 OpenCode 中配置

编辑 OpenCode 配置文件：`~/.config/opencode/config.json`

```json
{
  "mcps": {
    "tongtu-platform": {
      "command": "node",
      "args": ["C:\\Users\\majq1\\.config\\opencode\\mcps\\tongtu-platform\\dist\\index.js"],
      "env": {
        "TONGTU_APP_KEY": "your-app-key",
        "TONGTU_SIGN": "your-sign"
      }
    }
  }
}
```

## 可用工具

### 应用信息

| 工具名 | 描述 |
|--------|------|
| `get_app_info` | 获取应用信息，包括名称、分组、工作表列表 |

### 工作表操作

| 工具名 | 描述 |
|--------|------|
| `get_worksheet_info` | 获取工作表结构信息 |
| `get_worksheet_rows` | 获取工作表行数据（支持筛选、分页） |
| `add_worksheet_row` | 向工作表添加新行 |
| `update_worksheet_row` | 更新工作表行数据 |
| `delete_worksheet_rows` | 删除工作表行数据 |

### 应用角色

| 工具名 | 描述 |
|--------|------|
| `get_roles` | 获取角色列表 |
| `create_role` | 创建角色 |
| `delete_role` | 删除角色 |
| `add_role_member` | 添加角色成员 |
| `remove_role_member` | 移除角色成员 |

### 选项集

| 工具名 | 描述 |
|--------|------|
| `get_option_set` | 获取选项集 |
| `add_option_set` | 新增选项集 |
| `edit_option_set` | 编辑选项集 |
| `delete_option_set` | 删除选项集 |

### 业务流程

| 工具名 | 描述 |
|--------|------|
| `trigger_buy_task` | 发起采购任务 |

## API 说明

### 基础 URL

所有 API 请求的基础 URL 为 `https://ztoa.egova.com.cn`

### 重要端点

| 功能 | 端点 | 方法 |
|------|------|------|
| 获取应用信息 | `/api/v1/open/app/get` | GET |
| 获取工作表结构 | `/api/v2/open/worksheet/getWorksheetInfo` | POST |
| 获取工作表行数据 | `/api/v2/open/worksheet/getFilterRows` | POST |
| 新建行记录 | `/api/v2/open/worksheet/addRow` | POST |
| 更新行记录 | `/api/v2/open/worksheet/updateRow` | POST |
| 删除行记录 | `/api/v2/open/worksheet/deleteRow` | POST |

### 认证方式

每个 API 请求都需要携带以下认证参数：

- `appKey`: 应用 Key
- `sign`: 签名（直接使用给定的 sign，无需加密）

### 获取行数据参数

```json
{
  "appKey": "your-app-key",
  "sign": "your-sign",
  "worksheetId": "工作表ID或别名",
  "viewId": "视图ID，可为空字符串",
  "pageIndex": 1,
  "pageSize": 100,
  "filters": [
    {
      "controlId": "字段ID",
      "dataType": 6,
      "spliceType": 1,
      "filterType": 3,
      "value": "筛选值"
    }
  ]
}
```

### 筛选条件说明

| 参数 | 说明 |
|------|------|
| `dataType` | 1=文本, 2=数值, 6=数值, 11=单选 |
| `spliceType` | 1=AND, 2=OR |
| `filterType` | 1=包含, 3=等于, 7=大于, 8=小于, 9=大于等于, 10=小于等于, 13=区间 |

## 常用工作表参考

| 工作表名称 | ID | 别名 |
|------------|----|----|
| 人员职级表 | `63eb293d6028cc4370630dcf` | `ryzjb` |
| 人员认证总表 | `63e0b25fcc4ec422a4d43e6e` | `ryrzqkb_yc` |
| 工程能力认证 | `6315b359a67a71d4d9b690d6` | - |

### 人员职级表关键字段

| 字段名称 | controlId | 类型 |
|----------|-----------|------|
| 人员 | `63eb295c6028cc4370630dec` | 成员(26) |
| 当期职级 | `63eb2ab31c09549442d52caf` | 数值(6) |
| 是否当前最新职级 | `63eb32751c09549442d52dc3` | 单选(11) |
| 人员职级 | `65090fd0113116ae3b12bc90` | 单选(11) |

### 人员认证总表关键字段

| 字段名称 | controlId | 类型 |
|----------|-----------|------|
| 姓名 | `63e0b2cc681fb485bc9701cd` | 成员(26) |
| 人员职级 | `65113630933c0caa08fe66ea` | 关联字段(30) |
| 当期职级 | `6475c6682b2d32ac4f5155db` | 关联字段(30) |
| 悟空认证 | `63e0b449681fb485bc97022d` | 多选(10) |
| 星桥认证 | `63e0b449681fb485bc97022e` | 多选(10) |
| 毕升认证 | `63e0b449681fb485bc97022f` | 多选(10) |
| 灵珑认证 | `659b63c1676982eba284355d` | 多选(10) |
| 麒舰认证 | `677f620e7969ee40bf6f8969` | 多选(10) |
| 项目管理认证 | `63e0b83dcc4ec422a4d43f8d` | 多选(10) |
| 技术认证 | `63e0b83dcc4ec422a4d43f8e` | 多选(10) |

## 使用示例

### 获取应用信息

```
使用 get_app_info 工具获取当前应用的信息
```

### 查询工作表数据

```
使用 get_worksheet_rows 工具查询工作表 "ssxmys" 的数据
参数:
- worksheetId: "ssxmys"
- pageSize: 10
```

### 添加新行数据

```
使用 add_worksheet_row 工具向工作表添加数据
参数:
- worksheetId: "ssxmys"
- controlsJson: '[{"controlId":"title","value":"测试标题"}]'
```

## 开发

### 构建

```bash
npm run build
```

### 本地运行

```bash
TONGTU_APP_KEY=your-key TONGTU_SIGN=your-sign npm start
```

### 开发模式

```bash
npm run dev
```

## 许可证

MIT

## 数据查询规则

### 核心原则

通途平台的数据来源分为两类：
1. **工作表（Table）** - 通过 API 直接查询
2. **免密链接（Link）** - 嵌入的外部统计平台，需通过浏览器获取

### 查询流程

```
┌─────────────────────────────────────────────────────────────┐
│                     数据查询决策树                            │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  1. 首先尝试通过 API 查询工作表                                │
│     ↓                                                        │
│  2. 检查工作表是否存在/有数据                                  │
│     ├── 存在且有数据 → 直接使用                               │
│     └── 不存在或无数据 → 转步骤3                              │
│                                                              │
│  3. 查找分组中的免密链接                                       │
│     ├── 找到链接 → 通过浏览器访问链接获取数据                  │
│     └── 无链接 → 提示用户数据不可用                           │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### 特殊场景处理

| 场景 | 数据来源 | 处理方式 |
|------|----------|----------|
| 预算使用情况 | 免密链接 | 访问"预算统计"分组中的链接 |
| 项目验收情况 | 免密链接 | 访问"项目验收统计-明道"分组中的链接 |
| 人员职级查询 | 工作表 `ryzjb` | API 直接查询 |
| 人员认证情况 | 工作表 `ryrzqkb_yc` | API 直接查询 |
| 工程能力认证 | 工作表 | API 直接查询 |

### 免密链接分组

| 分组名称 | 包含内容 | 用途 |
|----------|----------|------|
| 项目验收统计-明道 | 初验/终验看板链接 | 获取验收率数据 |
| 项目相关统计 | 各类统计看板链接 | 项目综合数据 |
| 预算统计 | 预算使用情况链接 | 预算分析 |

### 浏览器访问方式

使用 `/playwright` skill 访问免密链接：

```typescript
// 1. 获取分组信息
get_worksheet_rows({ worksheetId: "分组工作表ID" })

// 2. 找到链接类型的项 (type=2)
// 3. 使用 playwright 访问链接
skill_mcp({
  mcp_name: "playwright",
  tool_name: "browser_navigate",
  arguments: { url: "链接地址" }
})

// 4. 获取页面数据
skill_mcp({
  mcp_name: "playwright",
  tool_name: "page_content",
  arguments: {}
})
```

## 相关链接

- [通途平台 API 文档](https://ztoa.egova.com.cn/worksheetapi/6987622c-c4c5-4d23-8ce4-0fd6887250a5)
- [Model Context Protocol](https://modelcontextprotocol.io/)