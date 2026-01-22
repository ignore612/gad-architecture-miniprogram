# 项目管理后台 - 编辑项目功能说明

## 📋 功能概览

管理后台的项目编辑页面已全面优化,新增以下核心功能:

### ✅ 已实现功能

1. **地理位置定位** - 腾讯地图集成
2. **建筑设计师管理** - 多选设计师并设置主创
3. **项目图片管理** - 完整的增删改查
4. **设计图纸管理** - 独立维护,条件展示

---

## 🗺️ 1. 地理位置定位

### 功能说明
- 用于小程序首页地图标记
- 支持"附近项目"搜索功能
- 使用腾讯地图API

### 操作步骤
1. 填写详细地址
2. 点击"选择地图位置"按钮
3. 在弹出的地图中点击选择精确位置
4. 确认后自动获取经纬度坐标

### 数据结构
```javascript
{
  latitude: 30.2741,   // 纬度
  longitude: 120.1551, // 经度
  address: '浙江省杭州市西湖区文三路'
}
```

### 腾讯地图集成
需要在 `MapPicker.jsx` 组件中配置:
```javascript
// 替换为你的腾讯地图Key
const script.src = `https://map.qq.com/api/gljs?v=1.exp&key=YOUR_TENCENT_MAP_KEY`;
```

申请地址: https://lbs.qq.com/

---

## 👨‍💼 2. 建筑设计师管理

### 功能说明
- 从设计师列表中多选参与者
- 必须设置一位主创设计师
- 主创只能从参与设计师中选择

### 操作步骤
1. **选择参与设计师**
   - 勾选框形式,可多选
   - 至少选择1位设计师
   
2. **设置主创设计师**
   - 下拉选择框
   - 只显示已选中的设计师
   - 必须选择一位作为主创

### 数据结构
```javascript
{
  designers: [1, 2, 3],  // 参与设计师ID数组
  leadDesigner: 1        // 主创设计师ID
}
```

### 验证规则
- ✅ 至少选择1位设计师
- ✅ 必须设置主创设计师
- ✅ 主创必须在参与设计师列表中

---

## 🖼️ 3. 项目图片管理

### 功能说明
- 完整的CRUD功能(增删改查)
- 实时预览已上传图片
- 支持拖拽排序(可扩展)
- 最多10张图片

### 操作步骤

#### 上传图片
1. 点击上传区域
2. 选择图片文件(JPG/PNG)
3. 自动添加到列表

#### 查看图片
- 点击图片缩略图预览大图
- 显示图片名称和索引

#### 删除图片
1. 点击图片上的删除图标
2. 确认删除操作
3. 从列表中移除

#### 已上传图片展示
- 灰色背景区域显示所有已上传图片
- 显示图片数量统计
- 支持点击预览

### 数据结构
```javascript
images: [
  {
    uid: '-1',
    name: 'image1.jpg',
    status: 'done',
    url: 'https://example.com/image1.jpg'
  },
  // ...
]
```

---

## 📐 4. 设计图纸管理

### 功能说明
- 独立于项目图片的图纸管理
- 在小程序项目详情页单独展示
- **如果没有图纸,不显示该栏目**

### 操作步骤
同项目图片管理,包括:
- ✅ 上传图纸
- ✅ 预览图纸
- ✅ 删除图纸
- ✅ 查看已上传图纸

### 显示逻辑
```javascript
// 小程序端判断逻辑
if (blueprints.length > 0) {
  // 显示"设计图纸"栏目
  <view>设计图纸内容</view>
} else {
  // 不显示该栏目
}
```

### 数据结构
```javascript
blueprints: [
  {
    uid: '-3',
    name: 'blueprint1.jpg',
    status: 'done',
    url: 'https://example.com/blueprint1.jpg'
  },
  // ...
]
```

---

## 📊 5. 项目列表页增强

### 新增显示列

| 列名 | 说明 | 示例 |
|------|------|------|
| 详细地址 | 项目具体地址 | 西湖区文三路 |
| 地理位置 | 经纬度标签 | 已定位(悬浮显示坐标) |
| 设计师 | 参与人数+主创 | 3位设计师 / 主创:张建筑 |
| 项目图片 | 图片数量徽章 | 8张(绿色徽章) |
| 设计图纸 | 图纸数量徽章 | 3张(蓝色徽章)或"无" |

---

## 🎨 6. UI/UX 优化

### 分区卡片设计
- **基本信息** - 项目名称、类型、面积等
- **地理位置** - 地区、地址、地图定位
- **建筑设计师** - 参与设计师、主创设计师
- **项目图片** - 展示图片上传和管理
- **设计图纸** - 施工图纸上传和管理

### 视觉提示
- ✅ 必填字段带红色星号
- ✅ 操作提示文字(灰色小字)
- ✅ 已设置内容用浅色背景高亮
- ✅ 删除操作需确认弹窗

### 响应式布局
- 双列表单布局(大屏)
- 单列布局(小屏)
- 表格横向滚动

---

## 🔧 7. 技术实现

### 状态管理
```javascript
const [images, setImages] = useState([]);              // 项目图片
const [blueprints, setBlueprints] = useState([]);      // 设计图纸
const [designers, setDesigners] = useState([]);        // 设计师列表
const [selectedDesigners, setSelectedDesigners] = useState([]); // 选中的设计师
const [leadDesigner, setLeadDesigner] = useState(null); // 主创设计师
const [location, setLocation] = useState({             // 地理位置
  latitude: null,
  longitude: null,
  address: ''
});
```

### 表单验证
```javascript
// 提交前验证
if (!location.latitude || !location.longitude) {
  message.warning('请选择项目地理位置');
  return;
}

if (selectedDesigners.length === 0) {
  message.warning('请至少选择一位建筑设计师');
  return;
}

if (!leadDesigner) {
  message.warning('请设置主创设计师');
  return;
}
```

### 图片上传处理
```javascript
// 项目图片
const handleUploadChange = ({ fileList }) => {
  setImages(fileList);
};

// 设计图纸
const handleBlueprintChange = ({ fileList }) => {
  setBlueprints(fileList);
};

// 图片预览
const handlePreview = async (file) => {
  setPreviewImage(file.url || file.preview);
  setPreviewVisible(true);
  setPreviewTitle(file.name);
};

// 删除确认
const handleRemoveImage = (file) => {
  Modal.confirm({
    title: '确认删除',
    content: '确定要删除这张图片吗?',
    onOk: () => {
      setImages(images.filter(img => img.uid !== file.uid));
      message.success('删除成功');
    },
  });
  return false;
};
```

---

## 🚀 8. 后续集成建议

### 后端API对接
```javascript
// src/api/project.js
export const projectAPI = {
  // 创建/更新项目
  save: async (data) => {
    const formData = new FormData();
    
    // 基本信息
    formData.append('name', data.name);
    formData.append('type', data.type);
    formData.append('location', JSON.stringify(data.location));
    formData.append('address', data.address);
    formData.append('latitude', data.latitude);
    formData.append('longitude', data.longitude);
    formData.append('area', data.area);
    formData.append('completedYear', data.completedYear);
    formData.append('isBenchmark', data.isBenchmark);
    formData.append('description', data.description);
    
    // 设计师
    formData.append('designers', JSON.stringify(data.designers));
    formData.append('leadDesigner', data.leadDesigner);
    
    // 图片文件
    data.images.forEach((img, index) => {
      if (img.originFileObj) {
        formData.append(`images`, img.originFileObj);
      }
    });
    
    // 图纸文件
    data.blueprints.forEach((bp, index) => {
      if (bp.originFileObj) {
        formData.append(`blueprints`, bp.originFileObj);
      }
    });
    
    return axios.post('/api/projects', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  }
};
```

### 云存储上传
```javascript
// 上传到CloudBase云存储
import cloudbase from '@cloudbase/js-sdk';

const app = cloudbase.init({ env: 'your-env-id' });

const uploadToCloud = async (file, type = 'image') => {
  const cloudPath = `projects/${type}/${Date.now()}-${file.name}`;
  const result = await app.uploadFile({
    cloudPath,
    filePath: file
  });
  return result.fileID;
};
```

### 小程序数据同步
```javascript
// 小程序端获取项目详情
const getProjectDetail = async (projectId) => {
  const project = await db.collection('projects')
    .doc(projectId)
    .get();
  
  // 获取设计师信息
  const designers = await db.collection('designers')
    .where({
      _id: _.in(project.designers)
    })
    .get();
  
  return {
    ...project,
    designerList: designers.data,
    leadDesignerInfo: designers.data.find(d => d._id === project.leadDesigner)
  };
};
```

---

## 📝 9. 数据库结构建议

### projects 表
```javascript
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
  leadDesigner: 1,               // 主创设计师ID
  images: ['url1', 'url2'],      // 项目图片URL数组
  blueprints: ['url1', 'url2'],  // 设计图纸URL数组
  createTime: '2024-01-20 10:30',
  updateTime: '2024-01-20 10:30'
}
```

### designers 表
```javascript
{
  _id: 1,
  name: '张建筑',
  position: '首席建筑师',
  isLead: true,
  avatar: 'https://...',
  specialty: '商业建筑,公共建筑',
  education: '清华大学建筑系',
  bio: '个人简介',
  awards: ['奖项1', '奖项2']
}
```

---

## ⚠️ 10. 注意事项

### 必填字段验证
- ✅ 项目名称、类型、地区、地址
- ✅ 建筑面积、完工年份
- ✅ **地理位置(经纬度)**
- ✅ **至少1位设计师**
- ✅ **主创设计师**

### 图片处理
- 建议压缩后上传(前端或后端)
- 推荐尺寸: 宽度1200-1920px
- 支持格式: JPG, PNG
- 单张限制: 5MB

### 地图定位
- 需要腾讯地图API Key
- 申请地址: https://lbs.qq.com/
- 配额限制: 免费额度10万次/天

### 性能优化
- 图片懒加载
- 列表分页加载
- 上传进度显示
- 防重复提交

---

## 📞 技术支持

如需帮助,请联系开发团队或查阅:
- 腾讯地图API文档: https://lbs.qq.com/webApi/
- Ant Design文档: https://ant.design/
- React文档: https://react.dev/

---

**最后更新**: 2024-01-22
