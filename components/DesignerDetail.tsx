import { X, GraduationCap, Award, Briefcase, Star } from 'lucide-react';
import { Designer } from '../data/designers';
import { Project } from '../App';
import { mockProjects } from '../data/projects';

interface DesignerDetailProps {
  designer: Designer | null;
  onClose: () => void;
  onProjectSelect: (project: Project) => void;
}

export function DesignerDetail({ designer, onClose, onProjectSelect }: DesignerDetailProps) {
  if (!designer) return null;

  const designerProjects = mockProjects.filter(p => designer.projectIds.includes(p.id));

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-[60] flex items-end backdrop-blur-sm">
      <div className="bg-white w-full max-h-[85vh] rounded-t-3xl overflow-hidden flex flex-col animate-slide-up shadow-2xl">
        {/* 头部 */}
        <div className="relative bg-gray-900 text-white px-6 py-8">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2.5 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-full transition-all"
            aria-label="关闭"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-start gap-4">
            {designer.avatar ? (
              <img
                src={designer.avatar}
                alt={designer.name}
                className="w-20 h-20 rounded-full bg-white bg-opacity-10 object-cover border border-white border-opacity-20"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-white bg-opacity-10 flex items-center justify-center text-2xl font-light border border-white border-opacity-20">
                {designer.name.charAt(0)}
              </div>
            )}
            <div className="flex-1">
              <h2 className="text-2xl font-light mb-2 tracking-wide">{designer.name}</h2>
              <p className="text-gray-300 text-sm font-light">{designer.title}</p>
            </div>
          </div>
        </div>

        {/* 内容 */}
        <div className="flex-1 overflow-y-auto bg-gray-50">
          <div className="max-w-2xl mx-auto">
            {/* 个人简介 */}
            <div className="bg-white px-6 py-5 mb-3">
              <h3 className="text-xs text-gray-500 mb-3 tracking-wide uppercase flex items-center gap-2">
                <Briefcase className="w-3.5 h-3.5" strokeWidth={1.5} />
                个人简介
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed font-light">{designer.bio}</p>
            </div>

            {/* 教育背景 */}
            {designer.education && (
              <div className="bg-white px-6 py-5 mb-3">
                <h3 className="text-xs text-gray-500 mb-3 tracking-wide uppercase flex items-center gap-2">
                  <GraduationCap className="w-3.5 h-3.5" strokeWidth={1.5} />
                  教育背景
                </h3>
                <div className="bg-gray-50 rounded-lg px-4 py-3 border border-gray-100">
                  <p className="text-sm text-gray-900 font-light">{designer.education}</p>
                </div>
              </div>
            )}

            {/* 获奖情况 */}
            {designer.awards && designer.awards.length > 0 && (
              <div className="bg-white px-6 py-5 mb-3">
                <h3 className="text-xs text-gray-500 mb-3 tracking-wide uppercase flex items-center gap-2">
                  <Award className="w-3.5 h-3.5" strokeWidth={1.5} />
                  获奖情况
                </h3>
                <div className="space-y-2">
                  {designer.awards.map((award, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 flex items-start gap-3"
                    >
                      <Award className="w-3.5 h-3.5 text-gray-400 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                      <span className="text-sm text-gray-900 font-light">{award}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 参与项目 */}
            <div className="bg-white px-6 py-5 mb-3">
              <h3 className="text-xs text-gray-500 mb-3 tracking-wide uppercase">
                参与项目 ({designerProjects.length})
              </h3>
              <div className="space-y-3">
                {designerProjects.map((project) => (
                  <button
                    key={project.id}
                    onClick={() => {
                      onProjectSelect(project);
                      onClose();
                    }}
                    className="w-full bg-white border border-gray-200 rounded-lg p-3 hover:border-gray-400 transition-all text-left"
                  >
                    <div className="flex gap-3">
                      <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                        <img
                          src={project.imageUrl}
                          alt={project.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-light text-gray-900 mb-1 flex items-center gap-1.5">
                          {project.name}
                          {project.isBenchmark && (
                            <Star className="w-3 h-3 text-gray-800 flex-shrink-0" fill="currentColor" strokeWidth={1.5} />
                          )}
                        </h4>
                        <p className="text-xs text-gray-500 line-clamp-2 mb-2 font-light">
                          {project.description}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-gray-400">
                          <span>{project.completedYear}</span>
                          <span>·</span>
                          <span>{(project.area / 10000).toFixed(1)}万㎡</span>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 底部留白 */}
            <div className="h-6"></div>
          </div>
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
