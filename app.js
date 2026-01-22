App({
  onLaunch() {
    // 初始化云开发
    if (!wx.cloud) {
      console.error('请使用 2.2.3 或以上的基础库以使用云能力');
    } else {
      wx.cloud.init({
        env: 'gad-4gwmac0v0dbc7397',
        traceUser: true
      });
    }
    
    // 小程序初始化
    console.log('gad小程序启动');
  },
  
  globalData: {
    // 全局数据
    searchHistory: [],
    favorites: [],
    // 云开发环境ID
    envId: 'gad-4gwmac0v0dbc7397'
  }
});
