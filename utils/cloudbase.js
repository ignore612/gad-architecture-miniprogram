// CloudBase 云数据库工具类
const db = wx.cloud.database();

// 项目类型映射
const projectTypes = {
  'commercial': '商业建筑',
  'residential': '住宅建筑',
  'public': '公共建筑',
  'industrial': '产业建筑'
};

/**
 * 获取所有项目
 * @param {number} limit - 限制返回数量(默认100)
 * @returns {Promise<Array>}
 */
async function getAllProjects(limit = 100) {
  try {
    const res = await db.collection('projects')
      .limit(limit)
      .get();
    return res.data || [];
  } catch (err) {
    console.error('获取项目列表失败:', err);
    return [];
  }
}

/**
 * 根据ID获取项目详情
 * @param {string} projectId - 项目ID
 * @returns {Promise<Object|null>}
 */
async function getProjectById(projectId) {
  try {
    const res = await db.collection('projects')
      .where({
        projectId: projectId
      })
      .get();
    return res.data && res.data.length > 0 ? res.data[0] : null;
  } catch (err) {
    console.error('获取项目详情失败:', err);
    return null;
  }
}

/**
 * 获取标杆项目
 * @returns {Promise<Array>}
 */
async function getBenchmarkProjects() {
  try {
    const res = await db.collection('projects')
      .where({
        isBenchmark: true
      })
      .get();
    return res.data || [];
  } catch (err) {
    console.error('获取标杆项目失败:', err);
    return [];
  }
}

/**
 * 搜索项目
 * @param {string} keyword - 搜索关键词
 * @returns {Promise<Array>}
 */
async function searchProjects(keyword) {
  if (!keyword) {
    return await getAllProjects();
  }
  
  try {
    // 由于云数据库不支持全文搜索,这里使用正则匹配(性能较低,建议后续优化)
    const res = await db.collection('projects')
      .where(db.command.or([
        {
          name: db.command.regex({
            regexp: keyword,
            options: 'i'
          })
        },
        {
          'location.address': db.command.regex({
            regexp: keyword,
            options: 'i'
          })
        }
      ]))
      .get();
    return res.data || [];
  } catch (err) {
    console.error('搜索项目失败:', err);
    return [];
  }
}

/**
 * 筛选项目
 * @param {Object} filters - 筛选条件
 * @returns {Promise<Array>}
 */
async function filterProjects(filters = {}) {
  try {
    let whereCondition = {};
    
    if (filters.type) {
      whereCondition.type = filters.type;
    }
    
    if (filters.province) {
      whereCondition['location.province'] = filters.province;
    }
    
    if (filters.onlyBenchmark) {
      whereCondition.isBenchmark = true;
    }
    
    // 年份范围筛选
    if (filters.yearRange) {
      const [minYear, maxYear] = filters.yearRange;
      whereCondition.completedYear = db.command.gte(minYear).and(db.command.lte(maxYear));
    }
    
    const res = await db.collection('projects')
      .where(whereCondition)
      .get();
    
    return res.data || [];
  } catch (err) {
    console.error('筛选项目失败:', err);
    return [];
  }
}

/**
 * 获取推荐项目(排除当前项目)
 * @param {string} currentId - 当前项目ID
 * @param {number} limit - 限制数量
 * @returns {Promise<Array>}
 */
async function getRecommendedProjects(currentId, limit = 5) {
  try {
    const res = await db.collection('projects')
      .where({
        projectId: db.command.neq(currentId)
      })
      .limit(limit)
      .get();
    return res.data || [];
  } catch (err) {
    console.error('获取推荐项目失败:', err);
    return [];
  }
}

/**
 * 获取所有设计师
 * @param {number} limit - 限制返回数量
 * @returns {Promise<Array>}
 */
async function getAllDesigners(limit = 100) {
  try {
    const res = await db.collection('designers')
      .limit(limit)
      .get();
    return res.data || [];
  } catch (err) {
    console.error('获取设计师列表失败:', err);
    return [];
  }
}

/**
 * 根据ID获取设计师详情
 * @param {string} designerId - 设计师ID
 * @returns {Promise<Object|null>}
 */
async function getDesignerById(designerId) {
  try {
    const res = await db.collection('designers')
      .where({
        designerId: designerId
      })
      .get();
    return res.data && res.data.length > 0 ? res.data[0] : null;
  } catch (err) {
    console.error('获取设计师详情失败:', err);
    return null;
  }
}

/**
 * 根据姓名获取设计师
 * @param {string} name - 设计师姓名
 * @returns {Promise<Object|null>}
 */
async function getDesignerByName(name) {
  try {
    const res = await db.collection('designers')
      .where({
        name: name
      })
      .get();
    return res.data && res.data.length > 0 ? res.data[0] : null;
  } catch (err) {
    console.error('根据姓名获取设计师失败:', err);
    return null;
  }
}

/**
 * 获取所有省份列表
 * @returns {Promise<Array>}
 */
async function getProvinces() {
  try {
    const res = await db.collection('projects')
      .field({
        'location.province': true
      })
      .get();
    
    const provinces = new Set();
    res.data.forEach(project => {
      if (project.location && project.location.province) {
        provinces.add(project.location.province);
      }
    });
    
    return Array.from(provinces).sort();
  } catch (err) {
    console.error('获取省份列表失败:', err);
    return [];
  }
}

/**
 * 获取项目类型名称
 * @param {string} type - 项目类型代码
 * @returns {string}
 */
function getProjectTypeName(type) {
  return projectTypes[type] || type;
}

/**
 * 计算两个地理坐标之间的距离（公里）
 * @param {number} lat1 - 纬度1
 * @param {number} lng1 - 经度1
 * @param {number} lat2 - 纬度2
 * @param {number} lng2 - 经度2
 * @returns {number}
 */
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

module.exports = {
  projectTypes,
  getAllProjects,
  getProjectById,
  getBenchmarkProjects,
  searchProjects,
  filterProjects,
  getRecommendedProjects,
  getAllDesigners,
  getDesignerById,
  getDesignerByName,
  getProvinces,
  getProjectTypeName,
  calculateDistance
};
