import { Mail, Globe, Phone, MapPin } from 'lucide-react';

export function ContactUs() {
  const handleWeChatClick = () => {
    // 模拟打开企业微信对话
    alert('即将打开企业微信对话（实际应用中会调用企业微信API）');
  };

  const handleEmailClick = () => {
    window.location.href = 'mailto:brand@gad.com.cn';
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:4008-330-118';
  };

  const handleWebsiteClick = () => {
    window.open('https://www.gad.com.cn', '_blank');
  };

  const handleSocialClick = (platform: string, account: string) => {
    // 模拟跳转到社交媒体
    alert(`即将跳转到${platform}：${account}`);
  };

  return (
    <div className="h-full overflow-y-auto bg-gray-50">
      <div className="max-w-2xl mx-auto">
        {/* Logo 和顶部信息 */}
        <div className="bg-white px-6 py-8 mb-3">
          <div className="flex items-start justify-between mb-6">
            <div className="text-4xl font-light tracking-wider" style={{ color: '#dc2626' }}>
              gad
            </div>
            <div className="text-right space-y-2">
              <button
                onClick={handleWebsiteClick}
                className="text-gray-600 hover:text-gray-900 transition-colors block"
              >
                <div className="flex items-center gap-1.5 justify-end">
                  <Globe className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span className="text-xs font-light">www.gad.com.cn</span>
                </div>
              </button>
              <button
                onClick={handlePhoneClick}
                className="text-gray-900 hover:text-gray-600 transition-colors block"
              >
                <div className="flex items-center gap-1.5 justify-end">
                  <Phone className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span className="text-base font-light tracking-wide">4008-330-118</span>
                </div>
              </button>
            </div>
          </div>
          <div className="h-px bg-gray-200"></div>
        </div>

        {/* FOLLOW US 关注我们 */}
        <div className="bg-white px-6 py-6 mb-3">
          <div className="flex items-start justify-between mb-6">
            <h2 className="text-xs text-gray-500 tracking-widest uppercase">Follow Us</h2>
            <h2 className="text-sm font-light text-gray-900">关注我们</h2>
          </div>

          <div className="space-y-3">
            {/* 微信 */}
            <button
              onClick={handleWeChatClick}
              className="w-full flex items-center justify-between py-3 px-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-all group border border-gray-100"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center border border-gray-200">
                  <svg className="w-4 h-4 text-gray-700" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.03-.407-.03zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z"/>
                  </svg>
                </div>
                <span className="text-sm font-light text-gray-700">微信</span>
              </div>
              <span className="text-xs font-light text-gray-500">@gad杰地设计</span>
            </button>

            {/* 微博 */}
            <button
              onClick={() => handleSocialClick('微博', '@gad杰地设计')}
              className="w-full flex items-center justify-between py-3 px-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-all group border border-gray-100"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center border border-gray-200">
                  <svg className="w-4 h-4 text-gray-700" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9.52 21.45c-5.42 0-9.83-3.3-9.83-7.37 0-1.42.56-2.76 1.64-3.96.77-.85 1.73-1.55 2.82-2.04-.12-.37-.18-.76-.18-1.16 0-1.77 1.18-3.25 2.8-3.62 2.42-.55 4.83 1.16 5.37 3.8.09.42.13.85.13 1.28h.01c2.71.25 4.82 2.58 4.82 5.45 0 3.03-2.37 5.5-5.29 5.5-.62 0-1.21-.11-1.76-.31-1.03.88-2.4 1.43-3.92 1.43h-.61zm10.24-11.45c-1.77 0-3.21-1.53-3.21-3.42s1.44-3.42 3.21-3.42c1.77 0 3.21 1.53 3.21 3.42s-1.44 3.42-3.21 3.42z"/>
                  </svg>
                </div>
                <span className="text-sm font-light text-gray-700">微博</span>
              </div>
              <span className="text-xs font-light text-gray-500">@gad杰地设计</span>
            </button>

            {/* 视频号 */}
            <button
              onClick={() => handleSocialClick('视频号', '@gad杰地设计')}
              className="w-full flex items-center justify-between py-3 px-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-all group border border-gray-100"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center border border-gray-200">
                  <svg className="w-4 h-4 text-gray-700" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
                <span className="text-sm font-light text-gray-700">视频号</span>
              </div>
              <span className="text-xs font-light text-gray-500">@gad杰地设计</span>
            </button>

            {/* 小红书 */}
            <button
              onClick={() => handleSocialClick('小红书', '@gad杰地设计')}
              className="w-full flex items-center justify-between py-3 px-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-all group border border-gray-100"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center border border-gray-200">
                  <svg className="w-4 h-4 text-gray-700" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L3 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z"/>
                  </svg>
                </div>
                <span className="text-sm font-light text-gray-700">小红书</span>
              </div>
              <span className="text-xs font-light text-gray-500">@gad杰地设计</span>
            </button>
          </div>
        </div>

        {/* CONTACT 联系方式 */}
        <div className="bg-white px-6 py-6 mb-3">
          <div className="flex items-start justify-between mb-6">
            <h2 className="text-xs text-gray-500 tracking-widest uppercase">Contact</h2>
            <h2 className="text-sm font-light text-gray-900">联系方式</h2>
          </div>

          <div className="space-y-4">
            {/* 邮箱 */}
            <button
              onClick={handleEmailClick}
              className="w-full flex items-start gap-3 py-3 px-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-all text-left border border-gray-100"
            >
              <Mail className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
              <div className="flex-1">
                <div className="text-xs text-gray-500 mb-1 font-light">品牌合作</div>
                <div className="text-sm text-gray-900 font-light">brand@gad.com.cn</div>
              </div>
            </button>

            {/* 地址 */}
            <div className="w-full flex items-start gap-3 py-3 px-4 bg-gray-50 rounded-lg border border-gray-100">
              <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
              <div className="flex-1">
                <div className="text-xs text-gray-500 mb-1 font-light">公司地址</div>
                <div className="text-sm text-gray-900 font-light leading-relaxed">
                  浙江省杭州市西湖区双口井巷1号1栋
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 企业微信客服 */}
        <div className="bg-white px-6 py-6 mb-3">
          <div className="flex items-start justify-between mb-6">
            <h2 className="text-xs text-gray-500 tracking-widest uppercase">Service</h2>
            <h2 className="text-sm font-light text-gray-900">在线客服</h2>
          </div>

          <button
            onClick={handleWeChatClick}
            className="w-full bg-gray-900 hover:bg-gray-800 text-white rounded-lg py-4 px-4 transition-all flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.03-.407-.03zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z"/>
            </svg>
            <span className="text-sm font-light tracking-wide">企业微信在线咨询</span>
          </button>
        </div>

        {/* 底部留白 */}
        <div className="h-6"></div>
      </div>
    </div>
  );
}