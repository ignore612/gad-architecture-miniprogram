# gad建筑设计展示小程序

## 项目简介

这是一个为建筑设计公司打造的微信小程序,用于展示公司的项目作品、设计师团队和联系方式。小程序采用**日式简约**设计风格,强调留白、轻量和呼吸感。

## 核心功能

### 1. 首页 (pages/home)
- ✅ 品牌logo展示
- ✅ 快速搜索功能(支持项目名称、地点搜索)
- ✅ 高级筛选(项目类型、省份、年份、标杆项目)
- ✅ 地图视图(腾讯地图集成,展示所有项目位置)
- ✅ 项目横向滚动列表
- ✅ 标杆项目标记

### 2. 项目详情页 (pages/project-detail)
- ✅ 图片轮播展示
- ✅ 项目基本信息(地址、面积、容积率等)
- ✅ 项目描述
- ✅ 设计团队展示(可点击查看设计师详情)
- ✅ 主创导览音频播放器
- ✅ 施工图纸展示
- ✅ 相关项目推荐

### 3. 设计师详情页 (pages/designer-detail)
- ✅ 设计师个人信息
- ✅ 教育背景
- ✅ 获奖情况
- ✅ 代表项目展示
- ✅ 主创导览音频

### 4. 联系我们页 (pages/contact)
- ✅ 品牌展示
- ✅ 社交媒体关注(微信、微博、视频号、小红书)
- ✅ 联系方式(邮箱、电话、地址)
- ✅ 地图导航
- ✅ 企业微信客服
- ✅ 公司简介

## 项目结构

```
gadproject/
├── app.js                 # 小程序入口
├── app.json               # 小程序全局配置
├── app.wxss               # 全局样式(日式简约风格)
├── project.config.json    # 开发工具配置
├── sitemap.json           # 索引配置
├── pages/                 # 页面目录
│   ├── home/              # 首页
│   │   ├── home.wxml
│   │   ├── home.wxss
│   │   ├── home.js
│   │   └── home.json
│   ├── project-detail/    # 项目详情页
│   │   ├── project-detail.wxml
│   │   ├── project-detail.wxss
│   │   ├── project-detail.js
│   │   └── project-detail.json
│   ├── designer-detail/   # 设计师详情页
│   │   ├── designer-detail.wxml
│   │   ├── designer-detail.wxss
│   │   ├── designer-detail.js
│   │   └── designer-detail.json
│   └── contact/           # 联系我们页
│       ├── contact.wxml
│       ├── contact.wxss
│       ├── contact.js
│       └── contact.json
├── utils/                 # 工具类
│   └── data.js            # 数据管理(项目、设计师数据及工具函数)
└── images/                # 图片资源(需自行添加)
    ├── home.png           # 首页tabbar图标
    ├── home-active.png    # 首页激活图标
    ├── contact.png        # 联系我们图标
    ├── contact-active.png # 联系我们激活图标
    ├── search.png         # 搜索图标
    ├── filter.png         # 筛选图标
    ├── location.png       # 定位图标
    ├── marker.png         # 地图标记
    ├── marker-star.png    # 标杆项目标记
    ├── play.png           # 播放按钮
    ├── pause.png          # 暂停按钮
    ├── close.png          # 关闭按钮
    ├── wechat.png         # 微信图标
    ├── weibo.png          # 微博图标
    ├── video.png          # 视频号图标
    ├── redbook.png        # 小红书图标
    ├── email.png          # 邮箱图标
    ├── phone.png          # 电话图标
    ├── location-pin.png   # 地址图标
    ├── wechat-work.png    # 企业微信图标
    └── trophy.png         # 奖杯图标
```

## 设计规范

### 视觉风格
- **配色**: 浅灰(#f8f8f8)、深灰(#333333)、白色(#ffffff)、红色logo(#ef4444)
- **字体**: 300(light)为主,强调轻量感
- **圆角**: 统一使用 16rpx / 12rpx / 8rpx
- **间距**: 32rpx、24rpx、16rpx 的间距体系
- **卡片**: 白色背景 + 微阴影(0 2rpx 8rpx rgba(0,0,0,0.04))

### 交互规范
- 点击项目卡片 → 跳转项目详情
- 点击设计师姓名 → 跳转设计师详情
- 地图标记点击 → 显示项目信息并可跳转详情
- 搜索历史自动保存(最多10条)
- 音频播放器支持进度拖拽

## 数据说明

### 项目数据 (25个项目)
包含以下字段:
- id, name, type(商业/住宅/公共/产业)
- location(经纬度、地址、省份、城市)
- completedYear, area, landArea, floorAreaRatio
- images[], drawings[]
- description, client
- architecturalDesigners[], technicalDesigners[], photographer, leadDesigner
- isBenchmark(是否为标杆项目)

### 设计师数据 (34位设计师)
包含以下字段:
- id, name, title, bio
- education, awards[]
- projectIds[](关联的项目ID)
- audioGuideUrl(主创导览音频)

## 待补充内容

### 1. 图片资源
需要在 `images/` 目录下添加以下图标(建议使用简约线性图标):
- tabbar图标(首页、联系我们)
- 功能图标(搜索、筛选、定位等)
- 社交媒体图标
- 地图标记图标

### 2. 数据完善
`utils/data.js` 文件中只包含了5个项目的完整数据,需要补充剩余20个项目的完整信息。可以从原始的 `data/projects.ts` 文件中复制完整数据。

### 3. 音频文件
需要准备设计师的主创导览音频文件,并上传到服务器,更新 audioGuideUrl 字段。

### 4. 地图配置
使用腾讯地图小程序组件需要:
1. 在[腾讯位置服务](https://lbs.qq.com/)申请key
2. 在小程序后台配置服务器域名

## 如何运行

1. 安装[微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
2. 打开微信开发者工具,导入项目
3. 选择项目目录: `gadproject`
4. AppID选择"测试号"或使用自己的小程序AppID
5. 点击"编译"即可在开发工具中预览

## 注意事项

1. **保持视觉一致性**: 所有后续修改必须保持日式简约风格
2. **数据结构**: 不要随意改动数据结构,影响现有功能
3. **性能优化**: 图片使用lazy-load,列表使用scroll-view
4. **兼容性**: 已适配微信小程序基础库2.32.0+

## 原React代码

原项目使用React + TypeScript开发,相关代码保留在以下目录:
- `App.tsx`, `main.tsx`, `index.css`
- `components/` 目录下的所有React组件

这些文件**不会**被小程序使用,可以保留作为参考或删除。

---

**设计理念**: 简约而不简单,留白传达呼吸感,细节体现专业度
