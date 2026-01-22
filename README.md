# GAD 建筑设计展示小程序

<div align="center">

![项目状态](https://img.shields.io/badge/状态-生产环境-success)
![微信小程序](https://img.shields.io/badge/微信小程序-v2.32.0-blue)
![CloudBase](https://img.shields.io/badge/CloudBase-已部署-brightgreen)

**采用日式简约设计风格的建筑设计作品展示平台**

[在线体验](#) | [功能介绍](#核心功能) | [技术栈](#技术栈) | [快速开始](#快速开始)

</div>

---

## 📱 项目简介

这是一个为建筑设计公司打造的微信小程序,用于展示公司的项目作品、设计师团队和联系方式。小程序采用**日式简约**设计风格,强调留白、轻量和呼吸感。

- **管理后台**: React + Vite + TypeScript
- **微信小程序**: 原生小程序 + 腾讯云 CloudBase
- **部署平台**: 腾讯云 CloudBase (云开发)

## ✨ 核心功能

### 1. 🏠 首页 (pages/home)
- ✅ 品牌logo展示
- ✅ 快速搜索功能(支持项目名称、地点搜索)
- ✅ 高级筛选(项目类型、省份、年份、标杆项目)
- ✅ 地图视图(腾讯地图集成,展示所有项目位置)
- ✅ 项目横向滚动列表
- ✅ 标杆项目标记

### 2. 📐 项目详情页 (pages/project-detail)
- ✅ 图片轮播展示
- ✅ 项目基本信息(地址、面积、容积率等)
- ✅ 项目描述
- ✅ 设计团队展示(可点击查看设计师详情)
- ✅ 主创导览音频播放器
- ✅ 施工图纸展示
- ✅ 相关项目推荐

### 3. 👨‍💼 设计师详情页 (pages/designer-detail)
- ✅ 设计师个人信息
- ✅ 教育背景
- ✅ 获奖情况
- ✅ 代表项目展示
- ✅ 主创导览音频

### 4. 📞 联系我们页 (pages/contact)
- ✅ 品牌展示
- ✅ 社交媒体关注(微信、微博、视频号、小红书)
- ✅ 联系方式(邮箱、电话、地址)
- ✅ 地图导航
- ✅ 企业微信客服
- ✅ 公司简介

## 🛠 技术栈

### 小程序端
- **框架**: 微信小程序原生开发
- **地图**: 腾讯地图小程序 SDK
- **云服务**: 腾讯云 CloudBase
- **数据库**: CloudBase 文档数据库 (MongoDB)
- **存储**: CloudBase 云存储 (COS)
- **基础库**: v2.32.0+

### 管理后台
- **框架**: React 18
- **构建工具**: Vite 5.4.21
- **语言**: TypeScript
- **UI库**: Tailwind CSS (可选)
- **路由**: React Router v6
- **状态管理**: React Hooks

### 云服务
- **环境ID**: `gad-4gwmac0v0dbc7397`
- **环境别名**: `gad`
- **所属区域**: 华东-上海 (ap-shanghai)
- **套餐类型**: 个人版

## 🚀 快速开始

### 小程序端开发

#### 1. 安装微信开发者工具
下载并安装 [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)

#### 2. 导入项目
```bash
# 克隆项目
git clone https://github.com/ignore612/gad-architecture-miniprogram.git
cd gad-architecture-miniprogram

# 使用微信开发者工具打开项目根目录
```

#### 3. 配置小程序
- **AppID**: `wxf902c52f824180df` (或使用测试号)
- **环境ID**: `gad-4gwmac0v0dbc7397`
- 在微信开发者工具中点击"编译"即可预览

### 管理后台开发

```bash
# 进入管理后台目录
cd admin

# 安装依赖
npm install

# 启动开发服务器
npm run dev      # http://localhost:3000

# 构建生产版本
npm run build
```

## 📦 项目结构

```
gadproject/
├── admin/                      # 管理后台 (React)
│   ├── src/                    # React源代码
│   ├── dist/                   # 构建输出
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
│   └── data.js                 # 数据管理
│
├── images/                     # 图片资源
├── app.js                      # 小程序入口
├── app.json                    # 小程序全局配置
├── app.wxss                    # 全局样式
├── project.config.json         # 微信开发者工具配置
├── DEPLOYMENT.md               # 部署文档
└── README.md                   # 项目说明
```

## 🎨 设计规范

### 视觉风格
- **配色方案**:
  - 主色调: `#f8f8f8` (浅灰)
  - 文字色: `#333333` (深灰)
  - 背景色: `#ffffff` (白色)
  - 品牌色: `#ef4444` (红色logo)
- **字体权重**: 300 (light) 为主,强调轻量感
- **圆角**: 统一使用 16rpx / 12rpx / 8rpx
- **间距**: 32rpx、24rpx、16rpx 的间距体系
- **卡片**: 白色背景 + 微阴影 `0 2rpx 8rpx rgba(0,0,0,0.04)`

### 交互规范
- 点击项目卡片 → 跳转项目详情
- 点击设计师姓名 → 跳转设计师详情
- 地图标记点击 → 显示项目信息并可跳转详情
- 搜索历史自动保存(最多10条)
- 音频播放器支持进度拖拽

## 🌐 部署信息

### 管理后台
- **访问地址**: https://gad-4gwmac0v0dbc7397-1345303133.tcloudbaseapp.com/admin/
- **部署方式**: CloudBase 静态网站托管
- **构建命令**: `npm run build`
- **输出目录**: `admin/dist/`

### 微信小程序
- **AppID**: `wxf902c52f824180df`
- **发布方式**: 微信开发者工具上传 → 微信公众平台审核

### CloudBase 资源
- **静态托管域名**: `gad-4gwmac0v0dbc7397-1345303133.tcloudbaseapp.com`
- **云存储桶**: `6761-gad-4gwmac0v0dbc7397-1345303133`
- **CDN域名**: `6761-gad-4gwmac0v0dbc7397-1345303133.tcb.qcloud.la`
- **数据库实例**: `tnt-itn8fnyom` (运行中)

## 📊 数据说明

### 项目数据 (25个项目)
- 项目类型: 商业、住宅、公共、产业
- 包含: 基本信息、位置、图片、设计团队、施工图纸等
- 标杆项目标记

### 设计师数据 (34位设计师)
- 个人信息、职位、简介
- 教育背景、获奖情况
- 关联项目、主创导览音频

## 🔗 快速链接

### CloudBase 控制台
- [环境总览](https://tcb.cloud.tencent.com/dev?envId=gad-4gwmac0v0dbc7397#/overview)
- [静态网站托管](https://tcb.cloud.tencent.com/dev?envId=gad-4gwmac0v0dbc7397#/static-hosting)
- [文档数据库](https://tcb.cloud.tencent.com/dev?envId=gad-4gwmac0v0dbc7397#/db/doc)
- [云存储](https://tcb.cloud.tencent.com/dev?envId=gad-4gwmac0v0dbc7397#/storage)

### 开发文档
- [CloudBase 文档](https://docs.cloudbase.net/)
- [微信小程序文档](https://developers.weixin.qq.com/miniprogram/dev/framework/)
- [腾讯位置服务](https://lbs.qq.com/)

## ❓ 常见问题

### Q1: 管理后台无法访问?
**解决**: 检查静态托管是否开启,确认文件已上传到 `/admin/` 目录

### Q2: 小程序提示云开发初始化失败?
**解决**: 
1. 确认小程序appid已关联CloudBase环境
2. 在小程序后台添加服务器域名:
   - `https://gad-4gwmac0v0dbc7397.ap-shanghai.app.tcloudbase.com`

### Q3: 如何更新部署?
**管理后台**: 
```bash
cd admin && npm run build
# 上传 dist 目录到静态托管
```

**小程序**: 在微信开发者工具中重新上传代码

## 📝 更新日志

### v1.0.0 (2026-01-22)
- ✅ 完成小程序核心功能开发
- ✅ 完成管理后台开发
- ✅ 部署到 CloudBase 生产环境
- ✅ 集成腾讯地图服务
- ✅ 实现音频播放功能
- ✅ 实现搜索和筛选功能

## 📄 License

MIT License

---

<div align="center">

**设计理念**: 简约而不简单,留白传达呼吸感,细节体现专业度

Made with ❤️ by GAD Team

</div>
