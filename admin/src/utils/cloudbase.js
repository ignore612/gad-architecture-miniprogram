import cloudbase from '@cloudbase/js-sdk';

// CloudBase 环境配置
const ENV_ID = 'gad-4gwmac0v0dbc7397';

// 初始化 CloudBase
const app = cloudbase.init({
  env: ENV_ID
});

// 获取认证对象
const auth = app.auth();

// 获取数据库对象
const db = app.database();

// 项目类型映射
const projectTypes = {
  'commercial': '商业建筑',
  'residential': '住宅建筑',
  'public': '公共建筑',
  'industrial': '产业建筑'
};

/**
 * 检查登录状态
 * @returns {Promise<boolean>}
 */
export async function checkLoginState() {
  try {
    const loginState = await auth.getLoginState();
    return !!(loginState && loginState.user);
  } catch (err) {
    console.error('检查登录状态失败:', err);
    return false;
  }
}

/**
 * 匿名登录
 * @returns {Promise<boolean>}
 */
export async function anonymousLogin() {
  try {
    await auth.anonymousAuthProvider().signIn();
    return true;
  } catch (err) {
    console.error('匿名登录失败:', err);
    return false;
  }
}

/**
 * 获取当前用户
 * @returns {Promise<Object|null>}
 */
export async function getCurrentUser() {
  try {
    const loginState = await auth.getLoginState();
    if (loginState && loginState.user) {
      return loginState.user;
    }
    return null;
  } catch (err) {
    console.error('获取用户信息失败:', err);
    return null;
  }
}

// ==================== 项目相关 API ====================

/**
 * 获取所有项目
 * @param {number} limit - 限制返回数量
 * @returns {Promise<Array>}
 */
export async function getAllProjects(limit = 100) {
  try {
    const res = await db.collection('projects')
      .limit(limit)
      .get();
    return res.data || [];
  } catch (err) {
    console.error('获取项目列表失败:', err);
    throw err;
  }
}

/**
 * 根据ID获取项目详情
 * @param {string} projectId - 项目ID
 * @returns {Promise<Object|null>}
 */
export async function getProjectById(projectId) {
  try {
    const res = await db.collection('projects')
      .where({
        projectId: projectId
      })
      .get();
    return res.data && res.data.length > 0 ? res.data[0] : null;
  } catch (err) {
    console.error('获取项目详情失败:', err);
    throw err;
  }
}

/**
 * 创建项目
 * @param {Object} projectData - 项目数据
 * @returns {Promise<string>} 返回新创建的文档ID
 */
export async function createProject(projectData) {
  try {
    const res = await db.collection('projects').add(projectData);
    return res.id;
  } catch (err) {
    console.error('创建项目失败:', err);
    throw err;
  }
}

/**
 * 更新项目
 * @param {string} docId - 文档_id
 * @param {Object} updateData - 更新数据
 * @returns {Promise<boolean>}
 */
export async function updateProject(docId, updateData) {
  try {
    await db.collection('projects').doc(docId).update(updateData);
    return true;
  } catch (err) {
    console.error('更新项目失败:', err);
    throw err;
  }
}

/**
 * 删除项目
 * @param {string} docId - 文档_id
 * @returns {Promise<boolean>}
 */
export async function deleteProject(docId) {
  try {
    await db.collection('projects').doc(docId).remove();
    return true;
  } catch (err) {
    console.error('删除项目失败:', err);
    throw err;
  }
}

/**
 * 搜索项目
 * @param {string} keyword - 搜索关键词
 * @returns {Promise<Array>}
 */
export async function searchProjects(keyword) {
  if (!keyword) {
    return await getAllProjects();
  }
  
  try {
    const res = await db.collection('projects')
      .where(db.command.or([
        {
          name: db.RegExp({
            regexp: keyword,
            options: 'i'
          })
        },
        {
          'location.address': db.RegExp({
            regexp: keyword,
            options: 'i'
          })
        }
      ]))
      .get();
    return res.data || [];
  } catch (err) {
    console.error('搜索项目失败:', err);
    throw err;
  }
}

// ==================== 设计师相关 API ====================

/**
 * 获取所有设计师
 * @param {number} limit - 限制返回数量
 * @returns {Promise<Array>}
 */
export async function getAllDesigners(limit = 100) {
  try {
    const res = await db.collection('designers')
      .limit(limit)
      .get();
    return res.data || [];
  } catch (err) {
    console.error('获取设计师列表失败:', err);
    throw err;
  }
}

/**
 * 根据ID获取设计师详情
 * @param {string} designerId - 设计师ID
 * @returns {Promise<Object|null>}
 */
export async function getDesignerById(designerId) {
  try {
    const res = await db.collection('designers')
      .where({
        designerId: designerId
      })
      .get();
    return res.data && res.data.length > 0 ? res.data[0] : null;
  } catch (err) {
    console.error('获取设计师详情失败:', err);
    throw err;
  }
}

/**
 * 创建设计师
 * @param {Object} designerData - 设计师数据
 * @returns {Promise<string>} 返回新创建的文档ID
 */
export async function createDesigner(designerData) {
  try {
    const res = await db.collection('designers').add(designerData);
    return res.id;
  } catch (err) {
    console.error('创建设计师失败:', err);
    throw err;
  }
}

/**
 * 更新设计师
 * @param {string} docId - 文档_id
 * @param {Object} updateData - 更新数据
 * @returns {Promise<boolean>}
 */
export async function updateDesigner(docId, updateData) {
  try {
    await db.collection('designers').doc(docId).update(updateData);
    return true;
  } catch (err) {
    console.error('更新设计师失败:', err);
    throw err;
  }
}

/**
 * 删除设计师
 * @param {string} docId - 文档_id
 * @returns {Promise<boolean>}
 */
export async function deleteDesigner(docId) {
  try {
    await db.collection('designers').doc(docId).remove();
    return true;
  } catch (err) {
    console.error('删除设计师失败:', err);
    throw err;
  }
}

// ==================== 工具函数 ====================

/**
 * 获取项目类型名称
 * @param {string} type - 项目类型代码
 * @returns {string}
 */
export function getProjectTypeName(type) {
  return projectTypes[type] || type;
}

/**
 * 获取所有项目类型
 * @returns {Object}
 */
export function getProjectTypes() {
  return projectTypes;
}

export { app, auth, db };
export default {
  app,
  auth,
  db,
  checkLoginState,
  anonymousLogin,
  getCurrentUser,
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  searchProjects,
  getAllDesigners,
  getDesignerById,
  createDesigner,
  updateDesigner,
  deleteDesigner,
  getProjectTypeName,
  getProjectTypes
};
