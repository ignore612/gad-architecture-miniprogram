import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, X } from 'lucide-react';

interface AudioGuidePlayerProps {
  designerName: string;
  audioUrl?: string;
  onClose: () => void;
}

export function AudioGuidePlayer({ designerName, audioUrl, onClose }: AudioGuidePlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // 模拟音频数据
    setDuration(180); // 3分钟的示例音频
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      // 模拟暂停
      setIsPlaying(false);
    } else {
      // 模拟播放
      setIsPlaying(true);
      // 模拟播放进度
      const interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= duration) {
            setIsPlaying(false);
            clearInterval(interval);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-[70] flex items-end backdrop-blur-sm">
      <div className="bg-white w-full rounded-t-3xl overflow-hidden animate-slide-up shadow-2xl">
        {/* 头部 */}
        <div className="relative bg-gradient-to-br from-gray-900 to-gray-700 text-white px-6 py-8">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-full transition-all"
            aria-label="关闭"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-white bg-opacity-10 flex items-center justify-center backdrop-blur-sm">
              <Volume2 className="w-8 h-8" />
            </div>
            <div>
              <div className="text-sm text-gray-300 mb-1">主创导览</div>
              <h2 className="text-xl font-light tracking-wide">{designerName}</h2>
            </div>
          </div>

          {/* 播放控制 */}
          <div className="space-y-4">
            {/* 进度条 */}
            <div className="space-y-2">
              <div className="h-1 bg-white bg-opacity-20 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-white transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-gray-300">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* 播放按钮 */}
            <div className="flex justify-center">
              <button
                onClick={togglePlay}
                className="w-16 h-16 bg-white text-gray-900 rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-lg"
                aria-label={isPlaying ? '暂停' : '播放'}
              >
                {isPlaying ? (
                  <Pause className="w-8 h-8" fill="currentColor" />
                ) : (
                  <Play className="w-8 h-8 ml-1" fill="currentColor" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* 内容区域 */}
        <div className="p-6 bg-gray-50">
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <h3 className="text-sm font-light text-gray-500 mb-3 tracking-wide">导览内容</h3>
            <div className="space-y-3 text-sm text-gray-700 leading-relaxed">
              <p>欢迎聆听本项目的主创导览。</p>
              <p>在这段音频中，我将为您介绍项目的设计理念、空间构思、技术创新以及建筑背后的故事。</p>
              <p>让我们一起走进这座建筑，感受设计的温度与力量。</p>
            </div>
          </div>

          {!audioUrl && (
            <div className="mt-4 text-xs text-center text-gray-400">
              *这是一个演示播放器，实际应用中将播放真实的音频内容
            </div>
          )}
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
