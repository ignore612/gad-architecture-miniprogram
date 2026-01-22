import { useState } from 'react';
import { Project } from '../App';
import { X, MapPin, Calendar, Maximize2, Star, Building2, Home, Landmark, Factory, ChevronLeft, ChevronRight, Users, Briefcase, Camera, FileText, Layers, Share2, Headphones } from 'lucide-react';
import { getDesignerByName } from '../data/designers';
import { mockProjects } from '../data/projects';
import { DesignerDetail } from './DesignerDetail';
import { ShareDialog } from './ShareDialog';
import { AudioGuidePlayer } from './AudioGuidePlayer';

interface ProjectDetailProps {
  project: Project | null;
  onClose: () => void;
  onProjectSelect?: (project: Project) => void;
}

export function ProjectDetail({ project, onClose, onProjectSelect }: ProjectDetailProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showImageViewer, setShowImageViewer] = useState(false);
  const [viewerImageIndex, setViewerImageIndex] = useState(0);
  const [selectedDesigner, setSelectedDesigner] = useState<any>(null);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [showAudioGuide, setShowAudioGuide] = useState(false);

  if (!project) return null;

  const getTypeLabel = (type: string): string => {
    const labels: Record<string, string> = {
      commercial: '商业建筑',
      residential: '住宅建筑',
      public: '公共建筑',
      industrial: '工业建筑'
    };
    return labels[type] || type;
  };

  const getTypeIcon = (type: string) => {
    const iconProps = { className: 'w-3.5 h-3.5' };
    switch (type) {
      case 'commercial':
        return <Building2 {...iconProps} />;
      case 'residential':
        return <Home {...iconProps} />;
      case 'public':
        return <Landmark {...iconProps} />;
      case 'industrial':
        return <Factory {...iconProps} />;
      default:
        return <Building2 {...iconProps} />;
    }
  };

  const getTypeColor = (type: string): string => {
    const colors: Record<string, string> = {
      commercial: 'bg-gray-800',
      residential: 'bg-gray-700',
      public: 'bg-gray-800',
      industrial: 'bg-gray-700'
    };
    return colors[type] || 'bg-gray-700';
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === project.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? project.images.length - 1 : prev - 1
    );
  };

  const openImageViewer = (index: number) => {
    setViewerImageIndex(index);
    setShowImageViewer(true);
  };

  const nextViewerImage = () => {
    setViewerImageIndex((prev) => 
      prev === project.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevViewerImage = () => {
    setViewerImageIndex((prev) => 
      prev === 0 ? project.images.length - 1 : prev - 1
    );
  };

  const handleDesignerClick = (designerName: string) => {
    const designer = getDesignerByName(designerName);
    if (designer) {
      setSelectedDesigner(designer);
    }
  };

  // 获取主创设计师信息
  const leadDesigner = project.leadDesigner ? getDesignerByName(project.leadDesigner) : null;

  // 整理建筑设计师列表，主创在前
  const sortedArchitecturalDesigners = project.architecturalDesigners ? [...project.architecturalDesigners] : [];
  if (project.leadDesigner && sortedArchitecturalDesigners.includes(project.leadDesigner)) {
    const index = sortedArchitecturalDesigners.indexOf(project.leadDesigner);
    sortedArchitecturalDesigners.splice(index, 1);
    sortedArchitecturalDesigners.unshift(project.leadDesigner);
  }

  // 获取推荐项目
  const getRecommendedProjects = (): { title: string; projects: Project[] } => {
    if (project.leadDesigner) {
      const designer = getDesignerByName(project.leadDesigner);
      if (designer) {
        const sameDesignerProjects = mockProjects.filter(
          p => p.id !== project.id && designer.projectIds.includes(p.id)
        ).slice(0, 3);
        
        if (sameDesignerProjects.length > 0) {
          return {
            title: `${project.leadDesigner}的其他作品`,
            projects: sameDesignerProjects
          };
        }
      }
    }

    const sameTypeProjects = mockProjects.filter(
      p => p.id !== project.id && p.type === project.type
    ).slice(0, 3);

    return {
      title: '相关项目',
      projects: sameTypeProjects
    };
  };

  const recommended = getRecommendedProjects();

  return (
    <>
      <div className="fixed inset-0 bg-white z-50 flex flex-col overflow-hidden">
        {/* 图片轮播区域 */}
        <div className="relative h-72 flex-shrink-0 bg-gray-100">
          <img
            src={project.images[currentImageIndex]}
            alt={`${project.name} - ${currentImageIndex + 1}`}
            className="w-full h-full object-cover cursor-pointer"
            onClick={() => openImageViewer(currentImageIndex)}
          />
          
          {/* 图片导航按钮 */}
          {project.images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full transition-all shadow-lg"
                aria-label="上一张"
              >
                <ChevronLeft className="w-5 h-5 text-gray-800" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full transition-all shadow-lg"
                aria-label="下一张"
              >
                <ChevronRight className="w-5 h-5 text-gray-800" />
              </button>
              
              {/* 图片指示器 */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                {project.images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`h-1 rounded-full transition-all ${
                      index === currentImageIndex 
                        ? 'bg-white w-8' 
                        : 'bg-white bg-opacity-40 w-1'
                    }`}
                    aria-label={`查看第${index + 1}张图片`}
                  />
                ))}
              </div>
            </>
          )}

          {/* 关闭按钮 */}
          <button
            onClick={onClose}
            className="absolute top-4 left-4 p-2.5 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full shadow-lg transition-all z-10"
            aria-label="关闭"
          >
            <X className="w-5 h-5 text-gray-800" />
          </button>

          {/* 分享按钮 */}
          <button
            onClick={() => setShowShareDialog(true)}
            className="absolute top-4 right-4 p-2.5 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full shadow-lg transition-all z-10"
            aria-label="分享"
          >
            <Share2 className="w-5 h-5 text-gray-800" />
          </button>
          
          {/* 标杆项目标签 */}
          {project.isBenchmark && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-gray-900 text-white rounded-full text-xs font-light flex items-center gap-1.5 shadow-lg">
              <Star className="w-3.5 h-3.5" fill="currentColor" />
              标杆项目
            </div>
          )}
        </div>

        {/* 缩略图区域 */}
        {project.images.length > 1 && (
          <div className="bg-white border-b border-gray-100 px-4 py-3">
            <div className="flex gap-2 overflow-x-auto pb-1">
              {project.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentImageIndex(index);
                  }}
                  className={`flex-shrink-0 w-14 h-14 rounded-lg overflow-hidden border transition-all ${
                    index === currentImageIndex
                      ? 'border-gray-800 ring-1 ring-gray-800'
                      : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${project.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 项目信息内容 */}
        <div className="flex-1 overflow-y-auto bg-gray-50">
          <div className="max-w-2xl mx-auto">
            {/* 标题和类型 */}
            <div className="bg-white px-6 py-6 mb-3">
              <div className="flex items-start justify-between gap-4 mb-4">
                <h2 className="text-2xl font-light text-gray-900 tracking-wide flex-1">{project.name}</h2>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-light text-white ${getTypeColor(project.type)}`}>
                  {getTypeIcon(project.type)}
                  {getTypeLabel(project.type)}
                </span>
              </div>

              {/* 主创导览按钮 */}
              {leadDesigner && leadDesigner.audioGuideUrl && (
                <button
                  onClick={() => setShowAudioGuide(true)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-all mb-4"
                >
                  <Headphones className="w-4 h-4" />
                  <span className="text-sm font-light tracking-wide">主创导览</span>
                </button>
              )}
            </div>

            {/* 核心信息卡片 */}
            <div className="bg-white px-6 py-5 mb-3">
              <div className="grid grid-cols-2 gap-4">
                <div className="border-l-2 border-gray-900 pl-3">
                  <div className="text-xs text-gray-500 mb-1 tracking-wide">建筑面积</div>
                  <div className="text-lg font-light text-gray-900">
                    {(project.area / 10000).toFixed(2)}
                    <span className="text-sm ml-1">万㎡</span>
                  </div>
                </div>

                {project.landArea && (
                  <div className="border-l-2 border-gray-300 pl-3">
                    <div className="text-xs text-gray-500 mb-1 tracking-wide">用地面积</div>
                    <div className="text-lg font-light text-gray-900">
                      {(project.landArea / 10000).toFixed(2)}
                      <span className="text-sm ml-1">万㎡</span>
                    </div>
                  </div>
                )}

                <div className="border-l-2 border-gray-300 pl-3">
                  <div className="text-xs text-gray-500 mb-1 tracking-wide">竣工时间</div>
                  <div className="text-lg font-light text-gray-900">{project.completedYear}</div>
                </div>

                {project.floorAreaRatio && (
                  <div className="border-l-2 border-gray-300 pl-3">
                    <div className="text-xs text-gray-500 mb-1 tracking-wide">容积率</div>
                    <div className="text-lg font-light text-gray-900">{project.floorAreaRatio}</div>
                  </div>
                )}
              </div>
            </div>

            {/* 位置信息 */}
            <div className="bg-white px-6 py-5 mb-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-xs text-gray-500 mb-1 tracking-wide">项目地址</div>
                  <div className="text-sm text-gray-700 font-light">{project.location.address}</div>
                </div>
              </div>
            </div>

            {/* 项目描述 */}
            <div className="bg-white px-6 py-5 mb-3">
              <h3 className="text-xs text-gray-500 mb-3 tracking-wide uppercase">项目简介</h3>
              <p className="text-sm text-gray-700 leading-relaxed font-light">{project.description}</p>
            </div>

            {/* 项目团队信息 */}
            <div className="bg-white px-6 py-5 mb-3">
              <h3 className="text-xs text-gray-500 mb-4 tracking-wide uppercase">项目团队</h3>
              
              <div className="space-y-5">
                {project.client && (
                  <div>
                    <div className="text-xs text-gray-500 mb-2 tracking-wide">业主单位</div>
                    <div className="text-sm text-gray-900 font-light">{project.client}</div>
                  </div>
                )}

                {sortedArchitecturalDesigners.length > 0 && (
                  <div>
                    <div className="text-xs text-gray-500 mb-2 tracking-wide">建筑设计</div>
                    <div className="flex flex-wrap gap-2">
                      {sortedArchitecturalDesigners.map((designer, index) => {
                        const isLead = designer === project.leadDesigner;
                        return (
                          <button
                            key={index}
                            onClick={() => handleDesignerClick(designer)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm border transition-all active:scale-95 ${
                              isLead
                                ? 'bg-gray-900 text-white border-gray-900 font-light'
                                : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400 font-light'
                            }`}
                          >
                            {isLead && <Star className="w-3 h-3" fill="currentColor" />}
                            {designer}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {project.technicalDesigners && project.technicalDesigners.length > 0 && (
                  <div>
                    <div className="text-xs text-gray-500 mb-2 tracking-wide">技术设计</div>
                    <div className="flex flex-wrap gap-2">
                      {project.technicalDesigners.map((designer, index) => (
                        <button
                          key={index}
                          onClick={() => handleDesignerClick(designer)}
                          className="inline-flex items-center px-3 py-1.5 bg-white rounded-full text-sm text-gray-700 border border-gray-200 hover:border-gray-400 transition-all active:scale-95 font-light"
                        >
                          {designer}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {project.photographer && (
                  <div>
                    <div className="text-xs text-gray-500 mb-2 tracking-wide">项目摄影</div>
                    <div className="text-sm text-gray-900 font-light">{project.photographer}</div>
                  </div>
                )}
              </div>
            </div>

            {/* 技术图纸 - 只在有图纸时显示 */}
            {project.drawings && project.drawings.length > 0 && (
              <div className="bg-white px-6 py-5 mb-3">
                <h3 className="text-xs text-gray-500 mb-3 tracking-wide uppercase">技术图纸</h3>
                <div className="grid grid-cols-2 gap-3">
                  {project.drawings.map((drawing, index) => (
                    <div
                      key={index}
                      className="aspect-[4/3] rounded-lg overflow-hidden bg-gray-100 cursor-pointer hover:opacity-90 transition-opacity border border-gray-200"
                      onClick={() => {
                        // 可以打开图纸查看器
                      }}
                    >
                      <img
                        src={drawing}
                        alt={`图纸 ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 推荐项目 */}
            {recommended.projects.length > 0 && (
              <div className="bg-white px-6 py-5 mb-3">
                <h3 className="text-xs text-gray-500 mb-3 tracking-wide uppercase">{recommended.title}</h3>
                <div className="space-y-3">
                  {recommended.projects.map((recProject) => (
                    <button
                      key={recProject.id}
                      onClick={() => {
                        if (onProjectSelect) {
                          onProjectSelect(recProject);
                        }
                      }}
                      className="w-full bg-white border border-gray-200 rounded-lg p-3 hover:border-gray-400 transition-all text-left"
                    >
                      <div className="flex gap-3">
                        <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                          <img
                            src={recProject.imageUrl}
                            alt={recProject.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-light text-gray-900 mb-1 flex items-center gap-1.5">
                            {recProject.name}
                            {recProject.isBenchmark && (
                              <Star className="w-3 h-3 text-gray-800 flex-shrink-0" fill="currentColor" />
                            )}
                          </h4>
                          <p className="text-xs text-gray-500 line-clamp-2 mb-2 font-light">
                            {recProject.description}
                          </p>
                          <div className="flex items-center gap-2 text-xs text-gray-400">
                            <span>{recProject.completedYear}</span>
                            <span>·</span>
                            <span>{(recProject.area / 10000).toFixed(1)}万㎡</span>
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 底部留白 */}
            <div className="h-6"></div>
          </div>
        </div>
      </div>

      {/* 图片全屏查看器 */}
      {showImageViewer && (
        <div className="fixed inset-0 bg-black z-[60] flex items-center justify-center">
          <button
            onClick={() => setShowImageViewer(false)}
            className="absolute top-4 right-4 p-2.5 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-full text-white transition-all z-10"
            aria-label="关闭"
          >
            <X className="w-6 h-6" />
          </button>

          <img
            src={project.images[viewerImageIndex]}
            alt={`${project.name} - ${viewerImageIndex + 1}`}
            className="max-w-full max-h-full object-contain"
          />

          {project.images.length > 1 && (
            <>
              <button
                onClick={prevViewerImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-full text-white transition-all"
                aria-label="上一张"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextViewerImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-full text-white transition-all"
                aria-label="下一张"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white text-sm bg-black bg-opacity-50 px-4 py-2 rounded-full font-light">
                {viewerImageIndex + 1} / {project.images.length}
              </div>
            </>
          )}
        </div>
      )}

      {/* 设计师详情 */}
      <DesignerDetail
        designer={selectedDesigner}
        onClose={() => setSelectedDesigner(null)}
        onProjectSelect={(p) => {
          if (onProjectSelect) {
            onProjectSelect(p);
          }
        }}
      />

      {/* 分享对话框 */}
      {showShareDialog && (
        <ShareDialog
          project={project}
          onClose={() => setShowShareDialog(false)}
        />
      )}

      {/* 主创导览播放器 */}
      {showAudioGuide && leadDesigner && (
        <AudioGuidePlayer
          designerName={leadDesigner.name}
          audioUrl={leadDesigner.audioGuideUrl}
          onClose={() => setShowAudioGuide(false)}
        />
      )}
    </>
  );
}
