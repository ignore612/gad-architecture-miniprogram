// 项目数据
const projects = [
  {
    id: '1',
    name: '中央商务综合体',
    type: 'commercial',
    isBenchmark: true,
    location: {
      lat: 39.9042,
      lng: 116.4074,
      address: '北京市东城区建国门内大街',
      province: '北京',
      city: '北京市'
    },
    completedYear: 2022,
    area: 150000,
    landArea: 35000,
    floorAreaRatio: 4.3,
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800',
    images: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800',
      'https://images.unsplash.com/photo-1694702740570-0a31ee1525c7?w=800',
      'https://images.unsplash.com/photo-1675756688096-f3fcf590de9b?w=800',
      'https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=800'
    ],
    drawings: [],
    description: '集办公、商业、酒店于一体的现代化城市综合体，采用国际先进的绿色建筑技术,打造智慧商务新地标。项目位于城市核心区域，交通便利，周边配套完善。',
    client: '北京城建集团',
    architecturalDesigners: ['张建国', '李明华', '王小红'],
    technicalDesigners: ['赵强', '孙丽娟'],
    photographer: '陈艺摄影工作室',
    leadDesigner: '张建国'
  },
  {
    id: '2',
    name: '滨江宅小区',
    type: 'residential',
    isBenchmark: false,
    location: {
      lat: 39.9100,
      lng: 116.4200,
      address: '北京市朝阳区朝阳公园路',
      province: '北京',
      city: '北京市'
    },
    completedYear: 2023,
    area: 85000,
    landArea: 28000,
    floorAreaRatio: 3.0,
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800'
    ],
    drawings: [],
    description: '坐落于城市滨江景观带，打造高品质生态住宅社区。充分利用江景资源，营造宜居的生活环境，配套完善的社区服务设施。',
    client: '华润置地',
    architecturalDesigners: ['刘建平', '张薇'],
    technicalDesigners: ['李强'],
    photographer: '张悦摄影',
    leadDesigner: '刘建平'
  },
  {
    id: '3',
    name: '市民文化中心',
    type: 'public',
    isBenchmark: true,
    location: {
      lat: 31.2304,
      lng: 121.4737,
      address: '上海市黄浦区人民大道',
      province: '上海',
      city: '上海市'
    },
    completedYear: 2021,
    area: 68000,
    landArea: 22000,
    floorAreaRatio: 3.1,
    imageUrl: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800',
    images: [
      'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800',
      'https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=800',
      'https://images.unsplash.com/photo-1584972758273-94e6cd64e9bb?w=800'
    ],
    drawings: [
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800',
      'https://images.unsplash.com/photo-1551135049-22a0cdaf4ad5?w=800'
    ],
    description: '集图书馆、美术馆、剧院于一体的大型文化综合设施。建筑外观采用现代设计语言，内部空间流动而开放，为市民提供丰富的文化体验。',
    client: '上海市文化和旅游局',
    architecturalDesigners: ['吴大鹏', '陈静', '周明'],
    technicalDesigners: ['王建国', '刘欣'],
    photographer: '林峰摄影工作室',
    leadDesigner: '吴大鹏'
  },
  {
    id: '4',
    name: '智能制造产业园',
    type: 'industrial',
    isBenchmark: false,
    location: {
      lat: 30.5728,
      lng: 104.0668,
      address: '四川省成都市高新区天府大道',
      province: '四川',
      city: '成都市'
    },
    completedYear: 2023,
    area: 120000,
    landArea: 45000,
    floorAreaRatio: 2.7,
    imageUrl: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800',
    images: [
      'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800',
      'https://images.unsplash.com/photo-1581093458791-9d42e3c95625?w=800'
    ],
    drawings: [],
    description: '面向未来的智能制造产业园区，采用模块化设计，灵活适应不同生产需求。注重绿色节能和智慧化管理。',
    client: '成都高新投资集团',
    architecturalDesigners: ['杨军', '胡晓明'],
    technicalDesigners: ['陈勇', '马丽'],
    photographer: '王磊摄影',
    leadDesigner: '杨军'
  },
  {
    id: '5',
    name: '金融大厦',
    type: 'commercial',
    isBenchmark: true,
    location: {
      lat: 31.2304,
      lng: 121.4737,
      address: '上海市浦东新区陆家嘴环路',
      province: '上海',
      city: '上海市'
    },
    completedYear: 2022,
    area: 180000,
    landArea: 12000,
    floorAreaRatio: 15.0,
    imageUrl: 'https://images.unsplash.com/photo-1708526729536-b7f76a84a190?w=800',
    images: [
      'https://images.unsplash.com/photo-1708526729536-b7f76a84a190?w=800',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800',
      'https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=800'
    ],
    drawings: [
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800'
    ],
    description: '位于陆家嘴金融核心区的甲级写字楼，采用双层幕墙，实现卓越的节能效果。智能化办公环境，提供国际一流的商务空间。',
    client: '上海国际金融中心',
    architecturalDesigners: ['宋建华', '钱薇'],
    technicalDesigners: ['吴强'],
    photographer: '陈艺摄影工作室',
    leadDesigner: '宋建华'
  }
  // ... 其他20个项目数据(篇幅限制,实际使用时包含全部25个)
];

// 设计师数据
const designers = [
  {
    id: 'd1',
    name: '张建国',
    title: '首席建筑师 / 合伙人',
    bio: '毕业于清华大学建筑学院，拥有20年建筑设计经验。主持设计多个大型城市综合体项目，作品曾获国家优质工程奖、詹天佑奖等多项荣誉。设计理念强调建筑与环境的和谐共生。',
    education: '清华大学建筑学硕士',
    awards: ['国家优质工程奖', '詹天佑奖', '中国建筑学会建筑设计奖'],
    projectIds: ['1', '9'],
    audioGuideUrl: '/audio/zhang_guide.mp3'
  },
  {
    id: 'd2',
    name: '李明华',
    title: '主创建筑师',
    bio: '同济大学建筑与城市规划学院硕士，专注于绿色建筑和可持续设计，在超高层建筑设计领域有丰富经验。',
    education: '同济大学建筑学硕士',
    awards: ['绿色建筑创新奖'],
    projectIds: ['1', '10']
  }
  // ... 其他32位设计师数据
];

// 工具函数

// 获取所有项目
function getAllProjects() {
  return projects;
}

// 根据ID获取项目
function getProjectById(id) {
  return projects.find(p => p.id === id);
}

// 获取所有设计师
function getAllDesigners() {
  return designers;
}

// 根据ID获取设计师
function getDesignerById(id) {
  return designers.find(d => d.id === id);
}

// 根据姓名获取设计师
function getDesignerByName(name) {
  return designers.find(d => d.name === name);
}

// 获取标杆项目
function getBenchmarkProjects() {
  return projects.filter(p => p.isBenchmark);
}

// 获取推荐项目(排除当前项目)
function getRecommendedProjects(currentId, limit = 5) {
  return projects
    .filter(p => p.id !== currentId)
    .slice(0, limit);
}

// 计算两个地理坐标之间的距离（公里）
function calculateDistance(lat1, lng1, lat2, lng2) {
  const R = 6371; // 地球半径（公里）
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
    Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLng / 2) *
    Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// 获取所有省份列表
function getProvinces() {
  const provinces = new Set();
  projects.forEach(project => {
    provinces.add(project.location.province);
  });
  return Array.from(provinces).sort();
}

// 搜索项目
function searchProjects(keyword) {
  if (!keyword) return projects;
  
  const lowerKeyword = keyword.toLowerCase();
  return projects.filter(p => 
    p.name.toLowerCase().includes(lowerKeyword) ||
    p.location.address.toLowerCase().includes(lowerKeyword) ||
    p.type.includes(lowerKeyword)
  );
}

// 筛选项目
function filterProjects(filters) {
  let result = projects;
  
  if (filters.type) {
    result = result.filter(p => p.type === filters.type);
  }
  
  if (filters.province) {
    result = result.filter(p => p.location.province === filters.province);
  }
  
  if (filters.city) {
    result = result.filter(p => p.location.city === filters.city);
  }
  
  if (filters.yearRange) {
    const [minYear, maxYear] = filters.yearRange;
    result = result.filter(p => 
      p.completedYear >= minYear && p.completedYear <= maxYear
    );
  }
  
  if (filters.areaRange) {
    const [minArea, maxArea] = filters.areaRange;
    result = result.filter(p => 
      p.area >= minArea && p.area <= maxArea
    );
  }
  
  if (filters.onlyBenchmark) {
    result = result.filter(p => p.isBenchmark);
  }
  
  return result;
}

// 项目类型映射
const projectTypes = {
  'commercial': '商业建筑',
  'residential': '住宅建筑',
  'public': '公共建筑',
  'industrial': '产业建筑'
};

function getProjectTypeName(type) {
  return projectTypes[type] || type;
}

module.exports = {
  projects,
  designers,
  getAllProjects,
  getProjectById,
  getAllDesigners,
  getDesignerById,
  getDesignerByName,
  getBenchmarkProjects,
  getRecommendedProjects,
  calculateDistance,
  getProvinces,
  searchProjects,
  filterProjects,
  getProjectTypeName,
  projectTypes
};
