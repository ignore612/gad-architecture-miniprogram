const { getProjectById, getDesignerByName, getRecommendedProjects, getProjectTypeName } = require('../../utils/data.js');

const audioCtx = wx.createInnerAudioContext();

Page({
  data: {
    project: null,
    leadDesigner: null,
    architecturalDesigners: [],
    recommendedProjects: [],
    
    // 图片相关
    currentImageIndex: 0,
    
    // 音频相关
    showAudioPlayer: false,
    isPlaying: false,
    audioProgress: 0,
    currentTime: '00:00',
    duration: '00:00',
    
    // 弹窗状态
    showDesignerModal: false,
    selectedDesigner: null,
    showShareModal: false
  },

  onLoad(options) {
    const { id } = options;
    if (id) {
      this.loadProjectDetail(id);
    }
    
    this.setupAudioListeners();
  },

  onUnload() {
    audioCtx.stop();
    audioCtx.destroy();
  },

  // 加载项目详情
  loadProjectDetail(id) {
    const project = getProjectById(id);
    if (!project) {
      wx.showToast({
        title: '项目不存在',
        icon: 'none'
      });
      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
      return;
    }

    project.typeName = getProjectTypeName(project.type);

    // 处理建筑设计师列表
    const architecturalDesigners = project.architecturalDesigners.map(name => ({
      name,
      isLead: name === project.leadDesigner
    }));

    // 获取主创设计师信息
    const leadDesigner = getDesignerByName(project.leadDesigner);

    // 获取推荐项目
    const recommendedProjects = getRecommendedProjects(id, 3).map(p => ({
      ...p,
      typeName: getProjectTypeName(p.type)
    }));

    this.setData({
      project,
      architecturalDesigners,
      leadDesigner,
      recommendedProjects
    });

    wx.setNavigationBarTitle({
      title: project.name
    });

    // 设置音频
    if (leadDesigner && leadDesigner.audioGuideUrl) {
      audioCtx.src = leadDesigner.audioGuideUrl;
    }
  },

  // 关闭页面
  onClose() {
    wx.navigateBack();
  },

  // 上一张图片
  onPrevImage() {
    const { currentImageIndex, project } = this.data;
    const newIndex = currentImageIndex === 0 ? project.images.length - 1 : currentImageIndex - 1;
    this.setData({ currentImageIndex: newIndex });
  },

  // 下一张图片
  onNextImage() {
    const { currentImageIndex, project } = this.data;
    const newIndex = currentImageIndex === project.images.length - 1 ? 0 : currentImageIndex + 1;
    this.setData({ currentImageIndex: newIndex });
  },

  // 缩略图点击
  onThumbnailClick(e) {
    const { index } = e.currentTarget.dataset;
    this.setData({ currentImageIndex: index });
  },

  // 点击主创导览按钮
  onAudioGuideClick() {
    this.setData({ showAudioPlayer: true });
  },

  // 关闭音频播放器
  onCloseAudioPlayer() {
    this.setData({ showAudioPlayer: false });
    audioCtx.stop();
  },

  // 点击设计师
  onDesignerClick(e) {
    const { designer } = e.currentTarget.dataset;
    const designerInfo = getDesignerByName(designer.name);
    
    if (designerInfo) {
      this.setData({
        selectedDesigner: designerInfo,
        showDesignerModal: true
      });
    } else {
      wx.showToast({
        title: '设计师信息暂未完善',
        icon: 'none'
      });
    }
  },

  // 关闭设计师弹窗
  onCloseDesignerModal() {
    this.setData({ showDesignerModal: false });
  },

  // 查看设计师详情
  onViewDesignerDetail() {
    const { selectedDesigner } = this.data;
    if (selectedDesigner) {
      this.setData({ showDesignerModal: false });
      wx.navigateTo({
        url: `/pages/designer-detail/designer-detail?id=${selectedDesigner.id}`
      });
    }
  },

  // 点击分享按钮
  onShareClick() {
    this.setData({ showShareModal: true });
  },

  // 关闭分享弹窗
  onCloseShareModal() {
    this.setData({ showShareModal: false });
  },

  // 生成长图
  onGeneratePoster() {
    wx.showLoading({
      title: '生成中...',
      mask: true
    });

    // 模拟生成长图
    setTimeout(() => {
      wx.hideLoading();
      
      // 实际项目中这里需要调用canvas绘制长图
      wx.showModal({
        title: '功能提示',
        content: '长图生成功能需要在实际项目中实现Canvas绘制。\n\n建议使用 painter 或 wxml-to-canvas 组件来生成项目详情长图。',
        showCancel: false,
        confirmText: '我知道了',
        success: () => {
          this.setData({ showShareModal: false });
          
          // 演示：保存项目主图到相册
          wx.getImageInfo({
            src: this.data.project.images[0],
            success: (res) => {
              wx.saveImageToPhotosAlbum({
                filePath: res.path,
                success: () => {
                  wx.showToast({
                    title: '图片已保存到相册',
                    icon: 'success'
                  });
                },
                fail: () => {
                  wx.showToast({
                    title: '保存失败,请授权相册权限',
                    icon: 'none'
                  });
                }
              });
            }
          });
        }
      });
    }, 1500);
  },

  // 转发小程序
  onShareMiniProgram() {
    this.setData({ showShareModal: false });
    
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    });
    
    wx.showToast({
      title: '请点击右上角分享',
      icon: 'none',
      duration: 2000
    });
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

  // 播放/暂停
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

  // 点击推荐项目
  onRecommendClick(e) {
    const { id } = e.currentTarget.dataset;
    audioCtx.stop();
    
    wx.redirectTo({
      url: `/pages/project-detail/project-detail?id=${id}`
    });
  },

  // 阻止事件冒泡
  onStopPropagation() {},

  // 分享配置
  onShareAppMessage() {
    const { project } = this.data;
    return {
      title: `${project.name} | gad建筑设计`,
      path: `/pages/project-detail/project-detail?id=${project.id}`,
      imageUrl: project.images[0]
    };
  },

  // 分享到朋友圈
  onShareTimeline() {
    const { project } = this.data;
    return {
      title: `${project.name} | gad建筑设计`,
      query: `id=${project.id}`,
      imageUrl: project.images[0]
    };
  }
});
