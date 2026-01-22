Page({
  data: {
    companyInfo: {
      website: 'www.gad.com.cn',
      phone: '4008-330-118',
      email: 'brand@gad.com.cn',
      address: '浙江省杭州市西湖区双龙井号1号楼',
      latitude: 30.2741,
      longitude: 120.1551
    },
    socialSchemes: {
      weibo: 'sinaweibo://',
      redbook: 'xhsdiscover://'
    }
  },

  // 复制或打开网址
  onOpenWebsite() {
    wx.setClipboardData({
      data: this.data.companyInfo.website,
      success: () => {
        wx.showToast({ title: '网址已复制', icon: 'success' });
      }
    });
  },

  // 拨打电话
  onCallPhone() {
    const phone = this.data.companyInfo.phone.replace(/-/g, '').replace(/\s/g, '');
    wx.makePhoneCall({ phoneNumber: phone });
  },

  // 社交媒体
  onSocialClick(e) {
    const { type, account } = e.currentTarget.dataset;
    const copyAccount = () => wx.setClipboardData({ data: account });

    if (type === 'weibo') {
      wx.showModal({
        title: '打开微博',
        content: `将前往微博,并已复制账号\n${account}`,
        confirmText: '前往',
        success: (res) => {
          if (res.confirm) {
            copyAccount();
            wx.showToast({ title: '请在微博搜索', icon: 'none' });
          }
        }
      });
      return;
    }

    if (type === 'redbook') {
      wx.showModal({
        title: '打开小红书',
        content: `将前往小红书,并已复制账号\n${account}`,
        confirmText: '前往',
        success: (res) => {
          if (res.confirm) {
            copyAccount();
            wx.showToast({ title: '请在小红书搜索', icon: 'none' });
          }
        }
      });
      return;
    }

    // 微信 / 视频号: 复制账号
    wx.showModal({
      title: type === 'video' ? '关注视频号' : '关注微信公众号',
      content: `已复制账号,请在微信中搜索:\n${account}`,
      confirmText: '复制账号',
      showCancel: false,
      success: () => copyAccount()
    });
  },

  // 复制邮箱
  onCopyEmail() {
    wx.setClipboardData({ data: this.data.companyInfo.email });
  },

  // 打开地图
  onOpenMap() {
    const { latitude, longitude, address } = this.data.companyInfo;
    wx.openLocation({ latitude, longitude, name: 'gad建筑设计', address, scale: 16 });
  },

  // 分享
  onShareAppMessage() {
    return {
      title: 'gad建筑设计 - 联系我们',
      path: '/pages/contact/contact'
    };
  },

  onShareTimeline() {
    return {
      title: 'gad建筑设计 - 联系我们',
      query: ''
    };
  }
});
