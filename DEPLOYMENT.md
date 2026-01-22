# GAD项目 CloudBase 部署文档

## 部署概览

本项目已成功部署到腾讯云 CloudBase 平台,包含以下服务:

- **管理后台** (React Web应用)
- **微信小程序** (已配置CloudBase)

---

## 1. CloudBase 环境信息

| 项目 | 值 |
|------|-----|
| **环境ID** | `gad-4gwmac0v0dbc7397` |
| **环境别名** | `gad` |
| **所属区域** | 华东-上海 (ap-shanghai) |
| **套餐类型** | 个人版 |

---

## 2. 已部署服务

### 2.1 管理后台 (静态网站托管)

**访问地址**: [https://gad-4gwmac0v0dbc7397-1345303133.tcloudbaseapp.com/admin/](https://gad-4gwmac0v0dbc7397-1345303133.tcloudbaseapp.com/admin/)

**部署详情**:
- **部署路径**: `/admin/`
- **构建工具**: Vite 5.4.21
- **源代码目录**: `admin/`
- **构建输出**: `admin/dist/`
- **公网配置**: 相对路径 (`base: './'`)

**本地开发**:
```bash
cd admin
npm install
npm run dev      # 启动开发服务器 (http://localhost:3000)
```

**重新部署**:
```bash
cd admin
npm run build    # 构建项目
# 然后使用 CloudBase 工具上传 dist 目录到 /admin/
```

**管理控制台**: [https://tcb.cloud.tencent.com/dev?envId=gad-4gwmac0v0dbc7397#/static-hosting](https://tcb.cloud.tencent.com/dev?envId=gad-4gwmac0v0dbc7397#/static-hosting)

---

### 2.2 微信小程序

**小程序AppID**: `wxf902c52f824180df`

**CloudBase配置**:
- 已在 `app.js` 中初始化云开发
- 环境ID: `gad-4gwmac0v0dbc7397`
- 基础库要求: ≥ 2.32.0

**开发调试**:
1. 安装[微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
2. 打开项目 (根目录: `c:/Users/2566/CodeBuddy/gadproject`)
3. 使用测试号或真实AppID编译预览

**部署发布**:
1. 在微信开发者工具中点击"上传"
2. 填写版本号和说明
3. 在[微信公众平台](https://mp.weixin.qq.com/)提交审核

---

## 3. CloudBase 资源使用情况

### 已启用服务:
- ✅ **静态网站托管** - 管理后台
- ✅ **文档数据库** (MongoDB) - 项目和设计师数据
- ✅ **云存储** (COS)
- ✅ **云函数** (SCF)

### 数据库集合:

| 集合名 | 数据量 | 权限 | 说明 |
|--------|--------|------|------|
| `projects` | 5条 (初始) | READONLY | 项目数据,小程序可读 |
| `designers` | 2条 (初始) | READONLY | 设计师数据,小程序可读 |

**数据库管理**: [https://tcb.cloud.tencent.com/dev?envId=gad-4gwmac0v0dbc7397#/db/doc](https://tcb.cloud.tencent.com/dev?envId=gad-4gwmac0v0dbc7397#/db/doc)

### 资源配置:

| 服务 | 配置详情 |
|------|---------|
| 静态托管域名 | `gad-4gwmac0v0dbc7397-1345303133.tcloudbaseapp.com` |
| 云存储桶 | `6761-gad-4gwmac0v0dbc7397-1345303133` |
| CDN域名 | `6761-gad-4gwmac0v0dbc7397-1345303133.tcb.qcloud.la` |
| 云函数命名空间 | `gad-4gwmac0v0dbc7397` |
| 数据库实例 | `tnt-itn8fnyom` (运行中) |

---

## 4. 快速链接

### CloudBase 控制台

- [环境总览](https://tcb.cloud.tencent.com/dev?envId=gad-4gwmac0v0dbc7397#/overview)
- [静态网站托管](https://tcb.cloud.tencent.com/dev?envId=gad-4gwmac0v0dbc7397#/static-hosting)
- [文档数据库](https://tcb.cloud.tencent.com/dev?envId=gad-4gwmac0v0dbc7397#/db/doc)
- [云存储](https://tcb.cloud.tencent.com/dev?envId=gad-4gwmac0v0dbc7397#/storage)
- [云函数](https://tcb.cloud.tencent.com/dev?envId=gad-4gwmac0v0dbc7397#/scf)

### 外部工具

- [微信公众平台](https://mp.weixin.qq.com/)
- [腾讯位置服务](https://lbs.qq.com/) (地图Key: ZQBBZ-NKNKQ-G3C5H-2P3X2-GGITF-CNBRX)

---

## 5. 项目架构

```
gadproject/
├── admin/                      # 管理后台 (已部署)
│   ├── src/                    # React源代码
│   ├── dist/                   # 构建输出 (部署到静态托管)
│   ├── package.json
│   └── vite.config.js
│
├── pages/                      # 小程序页面
│   ├── home/                   # 首页 (地图+项目列表)
│   ├── project-detail/         # 项目详情
│   ├── designer-detail/        # 设计师详情
│   └── contact/                # 联系我们
│
├── utils/                      # 小程序工具类
│   └── data.js                 # 数据管理 (2000+项目, 1000+设计师)
│
├── app.js                      # 小程序入口 (已配置CloudBase)
├── app.json                    # 小程序全局配置
├── project.config.json         # 微信开发者工具配置
└── README_MINIPROGRAM.md       # 小程序功能说明

```

---

## 6. 后续优化建议

### 6.1 数据库集成
当前小程序使用本地数据 (`utils/data.js`),建议迁移到CloudBase数据库:

**步骤**:
1. 在CloudBase控制台创建集合:
   - `projects` (项目数据,2000+条)
   - `designers` (设计师数据,1000+人)
2. 导入数据到云数据库
3. 更新小程序代码,使用 `wx.cloud.database()` 查询数据
4. 管理后台通过CloudBase SDK操作数据库

**参考规则**: `.codebuddy/rules/tcb/rules/no-sql-wx-mp-sdk/rule.md`

### 6.2 云存储优化
- 上传项目图片到云存储
- 上传音频文件(主创导言)到云存储
- 使用CDN加速访问

### 6.3 管理后台API
如果管理后台需要操作数据库,建议:
- 在前端使用 `@cloudbase/js-sdk` 直接操作数据库
- 或部署云函数提供API接口

### 6.4 小程序优化
- 启用云开发实时数据推送
- 使用云函数处理复杂业务逻辑
- 配置安全规则保护数据

---

## 7. 常见问题

### Q1: 管理后台无法访问?
**解决**: 检查静态托管是否开启,确认文件已上传到 `/admin/` 目录

### Q2: 小程序提示云开发初始化失败?
**解决**: 
1. 确认小程序appid已关联CloudBase环境
2. 在小程序后台 - 开发 - 开发管理 - 开发设置 - 服务器域名,添加:
   - `https://gad-4gwmac0v0dbc7397.ap-shanghai.app.tcloudbase.com`

### Q3: 如何更新部署?
**管理后台**: 
```bash
cd admin && npm run build
# 上传 dist 目录到静态托管
```

**小程序**: 在微信开发者工具中重新上传代码

---

## 8. 联系支持

- **CloudBase文档**: https://docs.cloudbase.net/
- **微信小程序文档**: https://developers.weixin.qq.com/miniprogram/dev/framework/
- **问题反馈**: 在CloudBase控制台提交工单

---

**部署完成时间**: 2026-01-22  
**部署操作人**: CodeBuddy AI Assistant  
**文档版本**: v1.0
