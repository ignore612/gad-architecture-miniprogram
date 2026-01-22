import { useState } from 'react';
import { X, Share2, Image as ImageIcon, QrCode } from 'lucide-react';
import { Project } from '../App';

interface ShareDialogProps {
  project: Project;
  onClose: () => void;
}

export function ShareDialog({ project, onClose }: ShareDialogProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGeneratePoster = async () => {
    setIsGenerating(true);
    // 模拟生成海报的过程
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsGenerating(false);
    // 这里实际应该生成海报并下载
    alert('海报生成成功！（实际应用中会生成并下载海报图片）');
  };

  const handleShareMiniProgram = () => {
    // 模拟分享小程序
    alert('分享小程序功能（实际应用中会调用微信小程序分享API）');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-[70] flex items-end backdrop-blur-sm">
      <div className="bg-white w-full rounded-t-3xl overflow-hidden animate-slide-up shadow-2xl">
        {/* 头部 */}
        <div className="relative px-6 py-5 border-b border-gray-100">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2.5 hover:bg-gray-50 rounded-full transition-all"
            aria-label="关闭"
          >
            <X className="w-5 h-5 text-gray-700" strokeWidth={1.5} />
          </button>
          <h3 className="text-sm font-light text-gray-900 flex items-center gap-2">
            <Share2 className="w-4 h-4" strokeWidth={1.5} />
            分享项目
          </h3>
          <p className="text-xs text-gray-500 mt-1.5 font-light">{project.name}</p>
        </div>

        {/* 分享选项 */}
        <div className="px-6 py-5 space-y-3">
          {/* 分享小程序 */}
          <button
            onClick={handleShareMiniProgram}
            className="w-full bg-gray-900 text-white rounded-lg p-4 hover:bg-gray-800 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white bg-opacity-10 rounded-full flex items-center justify-center">
                <QrCode className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div className="flex-1 text-left">
                <div className="text-sm font-light">分享小程序</div>
                <div className="text-xs text-gray-300 font-light">分享给微信好友或群聊</div>
              </div>
            </div>
          </button>

          {/* 生成海报 */}
          <button
            onClick={handleGeneratePoster}
            disabled={isGenerating}
            className="w-full bg-white border border-gray-200 text-gray-900 rounded-lg p-4 hover:border-gray-400 transition-all disabled:opacity-50"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center border border-gray-200">
                <ImageIcon className="w-5 h-5 text-gray-700" strokeWidth={1.5} />
              </div>
              <div className="flex-1 text-left">
                <div className="text-sm font-light">
                  {isGenerating ? '正在生成...' : '生成分享海报'}
                </div>
                <div className="text-xs text-gray-500 font-light">保存图片到相册后分享</div>
              </div>
            </div>
          </button>
        </div>

        {/* 取消按钮 */}
        <div className="px-6 pb-6">
          <button
            onClick={onClose}
            className="w-full py-3 text-sm font-light text-gray-500 hover:text-gray-700 transition-colors"
          >
            取消
          </button>
        </div>
      </div>

      <style>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          animation: slide-up 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>
    </div>
  );
}
