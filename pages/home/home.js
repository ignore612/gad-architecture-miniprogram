const { 
  getAllProjects, 
  searchProjects, 
  getProjectTypeName
} = require('../../utils/cloudbase.js');

Page({
  data: {
    displayProjects: [],
    allProjects: [],
    markers: [],
    mapCenter: {
      lat: 30.2741,
      lng: 120.1551
    },
    mapScale: 11,
    
    // 搜索相关
    showSearchModal: false,
    searchKeyword: '',
    searchHistory: [],
    
    // 筛选相关
    showFilterPanel: true,
    activeFilter: '',
  },

  onLoad() {
    this.loadProjects();
    this.loadSearchHistory();
  },

  // 加载项目数据
  async loadProjects() {
    wx.showLoading({ title: '加载中...' });
    
    try {
      const allProjects = await getAllProjects();
      
      const projectsWithType = allProjects.map(p => ({
        ...p,
        id: p.projectId, // 兼容原有的id字段
        typeName: getProjectTypeName(p.type),
        distance: this.calculateDistance(p.location)
      }));
      
      this.setData({
        displayProjects: projectsWithType.slice(0, 10),
        allProjects: projectsWithType
      });
      
      this.updateMarkers(projectsWithType);
    } catch (err) {
      console.error('加载项目失败:', err);
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
    } finally {
      wx.hideLoading();
    }
  },

  // 计算距离(模拟)
  calculateDistance(location) {
    const distances = ['0m', '500m', '1.2km', '2.5km', '3.8km'];
    return distances[Math.floor(Math.random() * distances.length)];
  },

  // 更新地图标记
  updateMarkers(projects) {
    const markers = projects.map((project, index) => ({
      id: index,
      latitude: project.location.lat,
      longitude: project.location.lng,
      title: project.name,
      iconPath: project.isBenchmark ? '/images/marker-star.png' : '/images/marker.png',
      width: 32,
      height: 32,
      callout: {
        content: project.name,
        fontSize: 12,
        borderRadius: 8,
        padding: 8,
        display: 'BYCLICK',
        bgColor: '#ffffff',
        color: '#333333',
        textAlign: 'center'
      }
    }));
    
    this.setData({ markers });
  },

  // 地图标记点击
  onMarkerTap(e) {
    const { markerId } = e.detail;
    const project = this.data.displayProjects[markerId];
    if (project) {
      wx.navigateTo({
        url: `/pages/project-detail/project-detail?id=${project.id}`
      });
    }
  },

  // 项目卡片点击
  onProjectClick(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/project-detail/project-detail?id=${id}`
    });
  },

  // 搜索输入
  onSearchInput(e) {
    const keyword = e.detail.value;
    this.setData({ searchKeyword: keyword });
  },

  // 搜索确认
  onSearchConfirm() {
    const { searchKeyword } = this.data;
    if (!searchKeyword.trim()) return;
    
    this.performSearch(searchKeyword);
    this.saveSearchHistory(searchKeyword);
  },

  // 执行搜索
  performSearch(keyword) {
    const results = searchProjects(keyword).map(p => ({
      ...p,
      typeName: getProjectTypeName(p.type),
      distance: this.calculateDistance(p.location)
    }));
    
    this.setData({ displayProjects: results });
    this.updateMarkers(results);
    
    if (results.length === 0) {
      wx.showToast({
        title: '未找到相关项目',
        icon: 'none'
      });
    } else if (results.length > 0) {
      // 地图聚焦到第一个结果
      this.setData({
        mapCenter: {
          lat: results[0].location.lat,
          lng: results[0].location.lng
        },
        mapScale: 13
      });
    }
  },

  // 保存搜索历史
  saveSearchHistory(keyword) {
    let history = this.data.searchHistory;
    history = [keyword, ...history.filter(item => item !== keyword)].slice(0, 10);
    this.setData({ searchHistory: history });
    wx.setStorageSync('searchHistory', history);
  },

  // 加载搜索历史
  loadSearchHistory() {
    const history = wx.getStorageSync('searchHistory') || [];
    this.setData({ searchHistory: history });
  },

  // 点击搜索历史
  onHistoryClick(e) {
    const { keyword } = e.currentTarget.dataset;
    this.setData({ searchKeyword: keyword });
    this.performSearch(keyword);
    this.setData({ showSearchModal: false });
  },

  // 清空搜索历史
  onClearHistory() {
    wx.showModal({
      title: '提示',
      content: '确定清空搜索历史?',
      success: (res) => {
        if (res.confirm) {
          this.setData({ searchHistory: [] });
          wx.removeStorageSync('searchHistory');
        }
      }
    });
  },

  // 关闭搜索弹窗
  onCloseSearchModal() {
    this.setData({ showSearchModal: false });
  },

  // 切换筛选面板
  onFilterToggle() {
    this.setData({
      showFilterPanel: !this.data.showFilterPanel
    });
  },

  // 筛选类型选择
  onFilterSelect(e) {
    const { type } = e.currentTarget.dataset;
    
    // 如果点击当前激活的筛选,则取消筛选
    if (this.data.activeFilter === type) {
      this.setData({ activeFilter: '' });
      this.loadProjects();
      return;
    }
    
    this.setData({ activeFilter: type });
    
    // 执行筛选
    const { allProjects } = this.data;
    let filtered = allProjects;
    
    if (type === '') {
      // 标杆项目
      filtered = allProjects.filter(p => p.isBenchmark);
    } else {
      // 按类型筛选
      filtered = allProjects.filter(p => p.type === type);
    }
    
    this.setData({ displayProjects: filtered });
    this.updateMarkers(filtered);
    
    if (filtered.length === 0) {
      wx.showToast({
        title: '该类型暂无项目',
        icon: 'none'
      });
    }
  },

  // 阻止事件冒泡
  onStopPropagation() {}
});
