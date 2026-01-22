import { useState, useEffect } from 'react';
import { Project } from '../App';
import { mockProjects, getProvinces } from '../data/projects';
import { Search, X, Star, Building2, Home, Landmark, Factory } from 'lucide-react';

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
  onProjectSelect: (project: Project) => void;
}

export function SearchDialog({ open, onClose, onProjectSelect }: SearchDialogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProjects, setFilteredProjects] = useState<Project[]>(mockProjects);
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedProvince, setSelectedProvince] = useState<string>('all');
  const provinces = getProvinces();

  useEffect(() => {
    if (!open) {
      setSearchQuery('');
      setSelectedType('all');
      setSelectedProvince('all');
    }
  }, [open]);

  useEffect(() => {
    let results = mockProjects;

    // 按省份筛选
    if (selectedProvince !== 'all') {
      results = results.filter(p => p.location.province === selectedProvince);
    }

    // 按类型筛选
    if (selectedType !== 'all') {
      if (selectedType === 'benchmark') {
        results = results.filter(p => p.isBenchmark);
      } else {
        results = results.filter(p => p.type === selectedType);
      }
    }

    // 按搜索词筛选
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      results = results.filter(
        p =>
          p.name.toLowerCase().includes(query) ||
          p.location.address.toLowerCase().includes(query) ||
          p.location.city.toLowerCase().includes(query) ||
          p.location.province.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    setFilteredProjects(results);
  }, [searchQuery, selectedType, selectedProvince]);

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
    const iconProps = { className: 'w-3.5 h-3.5', strokeWidth: 1.5 };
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

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex flex-col backdrop-blur-sm">
      {/* 搜索头部 */}
      <div className="bg-white px-4 py-4 shadow-sm border-b border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="搜索项目"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-gray-800 focus:border-gray-800 transition-all font-light bg-white"
              autoFocus
            />
          </div>
          <button
            onClick={onClose}
            className="p-2.5 hover:bg-gray-50 rounded-lg transition-colors"
            aria-label="关闭搜索"
          >
            <X className="w-5 h-5 text-gray-700" strokeWidth={1.5} />
          </button>
        </div>

        {/* 省份筛选 */}
        <div className="mb-4">
          <div className="text-xs text-gray-500 mb-2 tracking-wide uppercase">按省份筛选</div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            <button
              onClick={() => setSelectedProvince('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-light whitespace-nowrap transition-all ${
                selectedProvince === 'all'
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'
              }`}
            >
              全部省份
            </button>
            {provinces.map((province) => (
              <button
                key={province}
                onClick={() => setSelectedProvince(province)}
                className={`px-3 py-1.5 rounded-full text-xs font-light whitespace-nowrap transition-all ${
                  selectedProvince === province
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'
                }`}
              >
                {province}
              </button>
            ))}
          </div>
        </div>

        {/* 类型筛选 */}
        <div>
          <div className="text-xs text-gray-500 mb-2 tracking-wide uppercase">按类型筛选</div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            <button
              onClick={() => setSelectedType('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-light whitespace-nowrap transition-all ${
                selectedType === 'all'
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'
              }`}
            >
              全部类型
            </button>
            <button
              onClick={() => setSelectedType('benchmark')}
              className={`px-3 py-1.5 rounded-full text-xs font-light whitespace-nowrap transition-all flex items-center gap-1.5 ${
                selectedType === 'benchmark'
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'
              }`}
            >
              <Star className="w-3 h-3" fill={selectedType === 'benchmark' ? 'currentColor' : 'none'} strokeWidth={1.5} />
              标杆项目
            </button>
            <button
              onClick={() => setSelectedType('commercial')}
              className={`px-3 py-1.5 rounded-full text-xs font-light whitespace-nowrap transition-all flex items-center gap-1.5 ${
                selectedType === 'commercial'
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'
              }`}
            >
              {getTypeIcon('commercial')}
              商业建筑
            </button>
            <button
              onClick={() => setSelectedType('residential')}
              className={`px-3 py-1.5 rounded-full text-xs font-light whitespace-nowrap transition-all flex items-center gap-1.5 ${
                selectedType === 'residential'
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'
              }`}
            >
              {getTypeIcon('residential')}
              住宅建筑
            </button>
            <button
              onClick={() => setSelectedType('public')}
              className={`px-3 py-1.5 rounded-full text-xs font-light whitespace-nowrap transition-all flex items-center gap-1.5 ${
                selectedType === 'public'
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'
              }`}
            >
              {getTypeIcon('public')}
              公共建筑
            </button>
            <button
              onClick={() => setSelectedType('industrial')}
              className={`px-3 py-1.5 rounded-full text-xs font-light whitespace-nowrap transition-all flex items-center gap-1.5 ${
                selectedType === 'industrial'
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'
              }`}
            >
              {getTypeIcon('industrial')}
              工业建筑
            </button>
          </div>
        </div>
      </div>

      {/* 搜索结果 */}
      <div className="flex-1 overflow-y-auto bg-gray-50">
        <div className="px-4 py-3">
          <div className="text-xs text-gray-500 mb-3 font-light">
            找到 {filteredProjects.length} 个项目
          </div>
          <div className="space-y-3">
            {filteredProjects.map((project) => (
              <button
                key={project.id}
                onClick={() => {
                  onProjectSelect(project);
                  onClose();
                }}
                className="w-full bg-white border border-gray-200 rounded-lg p-3 hover:border-gray-400 transition-all text-left shadow-sm"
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
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 className="text-sm font-light text-gray-900 flex items-center gap-1.5">
                        {project.name}
                        {project.isBenchmark && (
                          <Star className="w-3 h-3 text-gray-800 flex-shrink-0" fill="currentColor" strokeWidth={1.5} />
                        )}
                      </h4>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-900 text-white rounded-full text-xs font-light flex-shrink-0">
                        {getTypeIcon(project.type)}
                        {getTypeLabel(project.type).replace('建筑', '')}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mb-2 font-light flex items-center gap-1">
                      <span>{project.location.city}</span>
                      <span>·</span>
                      <span>{project.completedYear}</span>
                      <span>·</span>
                      <span>{(project.area / 10000).toFixed(1)}万㎡</span>
                    </p>
                    <p className="text-xs text-gray-500 line-clamp-1 font-light">
                      {project.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Search className="w-8 h-8 text-gray-300" strokeWidth={1.5} />
              </div>
              <p className="text-sm text-gray-500 font-light">未找到相关项目</p>
              <p className="text-xs text-gray-400 mt-1 font-light">请尝试其他搜索条件</p>
            </div>
          )}

          {/* 底部留白 */}
          <div className="h-6"></div>
        </div>
      </div>
    </div>
  );
}
