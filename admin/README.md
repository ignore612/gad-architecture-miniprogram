# GAD 项目管理后台 v2.1

> 现代化的建筑项目管理系统,支持项目信息维护、设计师管理、地图定位等功能

---

## 🆕 v2.1 更新 (2024-01-22)

### 重大优化
- ✅ **腾讯地图Key已配置** - 地图功能可正常使用
- ✅ **优化设计师选择** - 支持1000+设计师(分页+搜索)
- ✅ **主创设计师逻辑** - 澄清为项目级别属性
- ✅ **新增音频管理** - 支持上传主创导言音频

详见: [UPDATE_V2.1.md](UPDATE_V2.1.md)

---

## 🎯 核心功能

### 1. 项目管理
- ✅ 项目信息CRUD(创建/查询/更新/删除)
- ✅ **地理位置定位**(腾讯地图已配置)
- ✅ **建筑设计师管理**(分页选择,支持1000+)
- ✅ **主创设计师设置**(项目级别)
- ✅ **主创导言音频**(上传/预览/删除)
- ✅ **项目图片管理**(增删改查)
- ✅ **设计图纸管理**(独立维护)
- ✅ 标杆项目标记
- ✅ 完整的表单验证

### 2. 设计师管理
- ✅ 设计师信息维护
- ✅ 头像上传
- ✅ 专长领域标签
- ✅ 参与项目统计
- ✅ 主创设计师标识

### 3. 数据概览
- ✅ 项目总数统计
- ✅ 设计师总数统计
- ✅ 标杆项目数量
- ✅ 覆盖城市数量
- ✅ 最近更新列表

---

## 🚀 快速开始

### 安装依赖
```bash
cd admin
npm install
```

### 启动开发服务器
```bash
npm run dev
```

浏览器自动打开: http://localhost:3000

### 登录信息
- 用户名: `admin`
- 密码: `admin123`

---

## ✨ v2.1 新增功能

### 🗺️ 腾讯地图Key已配置
- 真实API Key已配置
- 地图功能可正常使用
- 支持点击选择位置
- 支持地址搜索

### 👨‍💼 设计师选择优化
- 弹窗 + 表格选择模式
- 支持搜索(姓名/职位)
- 分页加载(每页10条)
- 支持1000+设计师
- 已选列表实时显示

### 🎯 主创设计师逻辑
- **项目级别**的属性
- 每个项目指定自己的主创
- 从参与设计师中选择
- 可以更换主创设计师
- 主创设计师带标签高亮

### 🎵 主创导言音频
- 上传音频文件(MP3/WAV)
- 音频预览播放
- 显示音频时长
- 音频删除功能
- 小程序端展示播放器

---

## 📊 项目列表增强

### 显示列
| 列名 | 说明 |
|------|------|
| 详细地址 | 项目具体地址 |
| 地理位置 | 经纬度标签(悬浮显示坐标) |
| 设计师 | 参与人数 + 主创设计师 |
| 项目图片 | 绿色徽章显示数量 |
| 设计图纸 | 蓝色徽章显示数量 |
| **主创导言** | **已上传/未上传状态(v2.1新增)** |

---

## 🗺️ 腾讯地图配置

### ✅ 已配置
API Key: `ZQBBZ-NKNKQ-G3C5H-2P3X2-GGITF-CNBRX`

地图功能可以直接使用,无需额外配置。

### 申请新Key(如需更换)
1. 访问: https://lbs.qq.com/
2. 注册/登录腾讯位置服务
3. 创建应用
4. 获取Key

### 配置Key
编辑文件: `src/components/MapPicker.jsx`
```javascript
// 替换为你的Key
const script.src = `https://map.qq.com/api/gljs?v=1.exp&key=YOUR_KEY`;
```

---

## 📂 项目结构

```
admin/
├── src/
│   ├── components/
│   │   └── MapPicker.jsx          # 腾讯地图选择器
│   ├── pages/
│   │   ├── Login.jsx               # 登录页
│   │   ├── Dashboard.jsx           # 数据概览
│   │   ├── ProjectList.jsx         # 项目列表
│   │   ├── ProjectForm.jsx         # 项目表单(核心)
│   │   ├── DesignerList.jsx        # 设计师列表
│   │   └── DesignerForm.jsx        # 设计师表单
│   ├── App.jsx                     # 主应用
│   ├── main.jsx                    # 入口
│   └── index.css                   # 全局样式
├── index.html
├── vite.config.js
├── package.json
├── README.md                        # 本文件
├── QUICK_START.md                   # 快速开始
├── PROJECT_MANAGEMENT_GUIDE.md      # 详细功能文档
└── FEATURES_CHANGELOG.md            # 更新日志
```

---

## 🎨 技术栈

- **React 18** - 前端框架
- **Ant Design 5** - UI组件库
- **React Router 6** - 路由管理
- **Vite** - 构建工具
- **腾讯地图API** - 地图选择器

---

## 📋 核心文件说明

### 1. ProjectForm.jsx
项目编辑表单核心组件,包含:
- 基本信息表单
- 地理位置选择
- **设计师管理(分页选择)**
- **主创设计师设置**
- **主创导言音频管理**
- 图片上传管理
- 图纸上传管理
- 完整表单验证

### 2. MapPicker.jsx
腾讯地图选择器组件:
- 地图初始化
- 点击选择坐标
- 地址搜索
- 逆地理编码

### 3. ProjectList.jsx
项目列表页,显示:
- 所有项目列表
- 新增字段(地址、坐标、设计师、图片、图纸、**音频**)
- 筛选和排序
- 编辑/删除操作

---

## 🔧 开发模式

当前为**演示版本**:
- ✅ 完整的UI界面
- ✅ 所有交互逻辑
- ✅ 表单验证
- ✅ 腾讯地图已配置
- ✅ 1000+设计师演示数据
- ⚠️ 数据存储在内存(刷新丢失)

### 后续对接

#### 1. 后端API
```javascript
// src/api/project.js
export const projectAPI = {
  list: () => axios.get('/api/projects'),
  getById: (id) => axios.get(`/api/projects/${id}`),
  create: (data) => axios.post('/api/projects', data),
  update: (id, data) => axios.put(`/api/projects/${id}`, data),
  delete: (id) => axios.delete(`/api/projects/${id}`),
};
```

#### 2. 云存储上传
```javascript
// 上传到CloudBase
import cloudbase from '@cloudbase/js-sdk';

const uploadImage = async (file) => {
  const result = await app.uploadFile({
    cloudPath: `projects/${Date.now()}-${file.name}`,
    filePath: file
  });
  return result.fileID;
};
```

#### 3. 数据库结构
```javascript
// projects 表
{
  _id: 'project_id',
  name: '项目名称',
  type: 'commercial',
  location: ['浙江省', '杭州市'],
  address: '详细地址',
  latitude: 30.2741,
  longitude: 120.1551,
  area: 25000,
  completedYear: 2023,
  isBenchmark: true,
  description: '项目简介',
  designers: [1, 2, 3],          // 设计师ID数组
  leadDesignerId: 1,             // 主创设计师ID(项目级别)
  images: ['url1', 'url2'],      // 项目图片URL数组
  blueprints: ['url1', 'url2'],  // 设计图纸URL数组
  audioIntroUrl: 'https://...',  // 主创导言音频URL
  audioIntroDuration: '3:25',    // 音频时长
  createTime: '2024-01-20',
  updateTime: '2024-01-20'
}
```

---

## 📱 小程序端对接

### 数据使用场景

#### 1. 首页地图标记
```javascript
// 使用 latitude, longitude 字段
wx.createMap({
  markers: projects.map(p => ({
    id: p.id,
    latitude: p.latitude,
    longitude: p.longitude,
    title: p.name
  }))
});
```

#### 2. 附近项目搜索
```javascript
// 基于用户位置搜索
const nearbyProjects = await searchNearby({
  userLat: userLocation.latitude,
  userLng: userLocation.longitude,
  radius: 5000 // 5公里
});
```

#### 3. 项目详情页
```javascript
// 显示设计团队
designers: [
  { id: 1, name: '张建筑', isLead: true },  // 主创
  { id: 2, name: '李设计', isLead: false }
]

// 条件显示图纸
<view wx:if="{{blueprints.length > 0}}">
  <text>设计图纸</text>
  <swiper>
    <swiper-item wx:for="{{blueprints}}">
      <image src="{{item}}"/>
    </swiper-item>
  </swiper>
</view>

// 条件显示主创导言
<view wx:if="{{audioIntroUrl}}">
  <text>主创导言</text>
  <audio 
    src="{{audioIntroUrl}}"
    controls
    name="{{projectName}}"
  />
  <text>时长: {{audioIntroDuration}}</text>
</view>
```

---

## ⚠️ 注意事项

### 必填字段
- ✅ 项目名称、类型
- ✅ 所在地区、详细地址
- ✅ **地理位置(经纬度)**
- ✅ 建筑面积、完工年份
- ✅ **至少1位设计师**
- ✅ **主创设计师**

### 图片建议
- 格式: JPG/PNG
- 尺寸: 宽度1200-1920px
- 大小: 单张<5MB
- 建议压缩后上传

### 音频建议
- 格式: MP3(推荐) / WAV / M4A
- 大小: <10MB
- 时长: 3-5分钟
- 建议使用云存储CDN

### 地图配额
- 腾讯地图API免费额度: 10万次/天
- 超出后按次计费
- 建议监控使用量

---

## 📚 文档导航

- **[快速开始](QUICK_START.md)** - 安装和启动指南
- **[功能详解](PROJECT_MANAGEMENT_GUIDE.md)** - 完整功能文档
- **[v2.0更新日志](FEATURES_CHANGELOG.md)** - v2.0版本更新
- **[v2.1更新日志](UPDATE_V2.1.md)** - v2.1版本更新(最新)

---

## 🔗 相关链接

- [Ant Design 文档](https://ant.design/)
- [React 文档](https://react.dev/)
- [Vite 文档](https://vitejs.dev/)
- [腾讯地图API](https://lbs.qq.com/webApi/)
- [CloudBase 文档](https://docs.cloudbase.net/)

---

## 📞 技术支持

如遇问题,请检查:
1. Node.js版本 >= 16
2. 依赖是否完整安装 (`npm install`)
3. 端口3000是否被占用
4. 浏览器控制台错误信息

详细问题请参考文档或联系开发团队。

---

## 📄 License

MIT License

---

**最后更新**: 2024-01-22  
**版本**: v2.1  
**状态**: ✅ 可用(演示版,地图已配置)

