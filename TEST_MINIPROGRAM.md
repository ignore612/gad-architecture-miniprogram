# 📱 小程序首页功能测试指南

## ✅ 测试前准备

### 1. 检查CloudBase环境配置
- **环境ID**: `gad-4gwmac0v0dbc7397`
- **区域**: 华东-上海 (ap-shanghai)
- **小程序AppID**: `wxf902c52f824180df`

### 2. 确认已完成的配置
- ✅ `app.js` 已初始化 `wx.cloud.init()`
- ✅ `utils/cloudbase.js` 已创建云数据库工具类
- ✅ `pages/home/home.js` 已更新使用云数据库
- ✅ 数据库已创建 `projects` 和 `designers` 集合
- ✅ 已导入5个项目和2位设计师初始数据

---

## 🚀 启动测试

### 方法1: 使用微信开发者工具（推荐）

#### 步骤:
1. **打开微信开发者工具**
   ```bash
   # Windows启动命令（如果安装在默认位置）
   "C:\Program Files (x86)\Tencent\微信web开发者工具\cli.bat" open --project "c:\Users\2566\CodeBuddy\gadproject"
   ```

2. **检查云开发配置**
   - 点击工具栏 "云开发" 按钮
   - 确认环境ID显示为: `gad-4gwmac0v0dbc7397`
   - 状态应显示: ✅ 已连接

3. **启用调试模式**
   - 勾选右上角 "调试基础库" 选项
   - 基础库版本建议: **2.20.0+** (支持云开发)

4. **编译运行**
   - 点击 "编译" 按钮
   - 小程序应加载首页(home)

---

## 🧪 测试清单

### ✅ 核心功能测试

#### 1. 页面加载测试
- [ ] **加载动画**: 页面打开时显示 "加载中..." 提示
- [ ] **项目列表**: 显示5个项目卡片
- [ ] **地图渲染**: 地图正常显示，包含5个标记点

**预期结果**:
```
显示项目:
- 中央商务综合体 (北京)
- 滨江豪宅小区 (北京)
- 市民文化中心 (上海)
- 智能制造产业园 (成都)
- 金融大厦 (上海)
```

#### 2. 搜索功能测试
- [ ] 点击搜索框，输入 "北京"
- [ ] 应显示2个项目（中央商务综合体、滨江豪宅小区）
- [ ] 地图自动定位到第一个搜索结果

#### 3. 筛选功能测试
- [ ] 点击 "商业建筑" 筛选
- [ ] 应显示2个项目（中央商务综合体、金融大厦）
- [ ] 点击 "标杆项目" 筛选
- [ ] 应显示3个项目（中央商务综合体、市民文化中心、金融大厦）

#### 4. 地图交互测试
- [ ] 点击地图上的标记点
- [ ] 应显示项目名称气泡(callout)
- [ ] 点击气泡应跳转到项目详情页

#### 5. 项目卡片点击测试
- [ ] 点击任意项目卡片
- [ ] 应跳转到 `pages/project-detail/project-detail?id=项目ID`

---

## 🐛 常见问题排查

### 问题1: 页面显示空白/没有数据

**可能原因**:
1. 云开发未正确初始化
2. 数据库权限问题
3. 网络连接问题

**解决方案**:
```javascript
// 1. 检查控制台日志
console.log('云开发已初始化');

// 2. 验证数据库连接
const db = wx.cloud.database();
db.collection('projects').get().then(res => {
  console.log('数据库查询成功:', res);
}).catch(err => {
  console.error('数据库查询失败:', err);
});
```

**检查步骤**:
1. 打开调试器 Console 面板
2. 查看是否有错误信息
3. 确认云开发环境ID是否正确
4. 检查数据库集合权限（应为READONLY）

---

### 问题2: 显示 "加载失败" 提示

**可能原因**:
1. 数据库集合不存在
2. 数据库无数据
3. 权限配置错误

**检查方法**:
1. 访问CloudBase控制台查看集合:
   - [Projects集合](https://tcb.cloud.tencent.com/dev?envId=gad-4gwmac0v0dbc7397#/db/doc/collection/projects)
   - [Designers集合](https://tcb.cloud.tencent.com/dev?envId=gad-4gwmac0v0dbc7397#/db/doc/collection/designers)

2. 确认权限设置:
   ```
   集合: projects
   权限: READONLY (所有用户可读)
   ```

3. 验证数据存在:
   ```
   projects: 应有5条记录
   designers: 应有2条记录
   ```

---

### 问题3: 搜索/筛选功能不工作

**可能原因**:
- `searchProjects()` 函数正则表达式问题
- 数据格式不匹配

**调试方法**:
```javascript
// 在 home.js 的 performSearch() 函数添加日志
performSearch(keyword) {
  console.log('搜索关键词:', keyword);
  
  const results = searchProjects(keyword).map(p => ({
    ...p,
    typeName: getProjectTypeName(p.type),
    distance: this.calculateDistance(p.location)
  }));
  
  console.log('搜索结果:', results);
  // ...
}
```

---

### 问题4: 地图不显示标记点

**可能原因**:
- 经纬度数据格式错误
- 标记图标路径不正确

**检查项目**:
```javascript
// 确认标记图标存在
/images/marker.png       // 普通项目标记
/images/marker-star.png  // 标杆项目标记
```

**如果图标不存在，使用默认样式**:
```javascript
iconPath: '', // 使用默认标记
width: 30,
height: 30
```

---

## 📊 性能测试

### 加载时间基准
- **首次加载**: < 2秒
- **数据库查询**: < 500ms
- **地图渲染**: < 1秒

### 监控方法
```javascript
// 在 loadProjects() 函数添加性能监控
async loadProjects() {
  const startTime = Date.now();
  wx.showLoading({ title: '加载中...' });
  
  try {
    const allProjects = await getAllProjects();
    const loadTime = Date.now() - startTime;
    console.log(`加载完成，耗时: ${loadTime}ms`);
    
    // ... 其余代码
  }
}
```

---

## 📝 测试报告模板

### 测试结果记录

```markdown
测试时间: ____年__月__日 __:__
测试环境: 微信开发者工具 / 真机调试
基础库版本: ________

### 功能测试结果
- [ ] 页面加载: ✅ 正常 / ❌ 异常（原因:______）
- [ ] 项目列表显示: ✅ 5个 / ❌ __个
- [ ] 地图渲染: ✅ 正常 / ❌ 异常
- [ ] 搜索功能: ✅ 正常 / ❌ 异常
- [ ] 筛选功能: ✅ 正常 / ❌ 异常
- [ ] 地图交互: ✅ 正常 / ❌ 异常

### 性能数据
- 首次加载时间: ____ms
- 数据库查询时间: ____ms

### 发现的问题
1. ____________
2. ____________

### 待优化项
1. ____________
2. ____________
```

---

## 🔧 调试技巧

### 1. 开启详细日志
在 `app.js` 中添加:
```javascript
wx.cloud.init({
  env: 'gad-4gwmac0v0dbc7397',
  traceUser: true
});

// 开启云开发调试日志
wx.setEnableDebug({
  enableDebug: true
});
```

### 2. 使用真机调试
1. 点击工具栏 "预览" 按钮
2. 使用微信扫码在手机上测试
3. 检查真机性能和兼容性

### 3. 查看云开发日志
- 访问: [云开发日志](https://tcb.cloud.tencent.com/dev?envId=gad-4gwmac0v0dbc7397#/devops/log)
- 查看数据库调用记录
- 监控性能和错误

---

## ✅ 验收标准

### 必须满足:
1. ✅ 页面正常加载，无报错
2. ✅ 显示5个项目数据
3. ✅ 地图显示5个标记点
4. ✅ 搜索功能正常
5. ✅ 筛选功能正常
6. ✅ 点击跳转正常

### 推荐优化:
1. 🔄 添加下拉刷新功能
2. 🔄 优化加载动画体验
3. 🔄 添加错误重试机制
4. 🔄 优化地图性能（懒加载）

---

## 📚 下一步

测试通过后，继续完成:
1. **项目详情页** (`pages/project-detail/project-detail.js`)
2. **设计师列表页** (`pages/designers/designers.js`)
3. **设计师详情页** (`pages/designer-detail/designer-detail.js`)

参考: `NEXT_STEPS.md` 第2阶段
