const { getDesignerById, getProjectById } = require('../../utils/data.js');

const audioCtx = wx.createInnerAudioContext();

Page({
  data: {
    designer: null,
    projects: [],
    isPlaying: false,
    audioProgress: 0,
    currentTime: '00:00',
    duration: '00:00'
  },

  onLoad(options) {
    const { id } = options;
    if (id) {
      this.loadDesignerDetail(id);
    }
    
    this.setupAudioListeners();
  },

  onUnload() {
    audioCtx.stop();
    audioCtx.destroy();
  },

  // 加载设计师详情
  loadDesignerDetail(id) {
    const designer = getDesignerById(id);
    if (!designer) {
      wx.showToast({
        title: '设计师不存在',
        icon: 'none'
      });
      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
      return;
    }

    // 加载设计师的项目
    const projects = designer.projectIds
      .map(pid => getProjectById(pid))
      .filter(p => p);

    this.setData({
      designer,
      projects
    });

    // 设置页面标题
    wx.setNavigationBarTitle({
      title: designer.name
    });

    // 设置音频源
    if (designer.audioGuideUrl) {
      audioCtx.src = designer.audioGuideUrl;
    }
  },

  // 设置音频监听器
  setupAudioListeners() {
    audioCtx.onPlay(() => {
      this.setData({ isPlaying: true });
    });

    audioCtx.onPause(() => {
      this.setData({ isPlaying: false });
    });

    audioCtx.onStop(() => {
      this.setData({ 
        isPlaying: false,
        audioProgress: 0,
        currentTime: '00:00'
      });
    });

    audioCtx.onEnded(() => {
      this.setData({ 
        isPlaying: false,
        audioProgress: 0,
        currentTime: '00:00'
      });
    });

    audioCtx.onTimeUpdate(() => {
      const current = audioCtx.currentTime;
      const duration = audioCtx.duration;
      
      if (duration > 0) {
        const progress = (current / duration) * 100;
        this.setData({
          audioProgress: progress,
          currentTime: this.formatTime(current),
          duration: this.formatTime(duration)
        });
      }
    });

    audioCtx.onError((res) => {
      console.error('音频播放错误:', res);
      wx.showToast({
        title: '音频加载失败',
        icon: 'none'
      });
    });
  },

  // 格式化时间
  formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  },

  // 播放/暂停切换
  onTogglePlay() {
    if (this.data.isPlaying) {
      audioCtx.pause();
    } else {
      audioCtx.play();
    }
  },

  // 进度条改变
  onProgressChange(e) {
    const progress = e.detail.value;
    const duration = audioCtx.duration;
    if (duration > 0) {
      const seekTime = (progress / 100) * duration;
      audioCtx.seek(seekTime);
    }
  },

  // 点击项目
  onProjectClick(e) {
    const { id } = e.currentTarget.dataset;
    audioCtx.stop();
    
    wx.navigateTo({
      url: `/pages/project-detail/project-detail?id=${id}`
    });
  },

  // 分享
  onShareAppMessage() {
    const { designer } = this.data;
    return {
      title: `gad - ${designer.name}`,
      path: `/pages/designer-detail/designer-detail?id=${designer.id}`
    };
  }
});
