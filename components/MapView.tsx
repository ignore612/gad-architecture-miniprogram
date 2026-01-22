import { useEffect, useRef, useState } from 'react';
import { Project } from '../App';
import { mockProjects } from '../data/projects';
import { Building2, Home, Landmark, Factory, Star } from 'lucide-react';

interface MapViewProps {
  selectedProject: Project | null;
  onProjectSelect: (project: Project) => void;
}

export function MapView({ selectedProject, onProjectSelect }: MapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [mapCenter, setMapCenter] = useState({ lat: 30.8, lng: 118.5 });
  const [zoom] = useState(6.5);

  // 当选中项目时，将地图中心移动到该项目
  useEffect(() => {
    if (selectedProject) {
      setMapCenter({
        lat: selectedProject.location.lat,
        lng: selectedProject.location.lng
      });
    }
  }, [selectedProject]);

  const getProjectIcon = (project: Project) => {
    const iconProps = { className: 'w-4 h-4', strokeWidth: 1.5 };
    
    if (project.isBenchmark) {
      return <Star {...iconProps} fill="currentColor" />;
    }
    
    switch (project.type) {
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

  const getProjectColor = (project: Project) => {
    if (project.isBenchmark) {
      return 'bg-gray-900 text-white border-gray-900';
    }
    
    switch (project.type) {
      case 'commercial':
        return 'bg-gray-800 text-white border-gray-800';
      case 'residential':
        return 'bg-gray-700 text-white border-gray-700';
      case 'public':
        return 'bg-gray-800 text-white border-gray-800';
      case 'industrial':
        return 'bg-gray-700 text-white border-gray-700';
      default:
        return 'bg-gray-600 text-white border-gray-600';
    }
  };

  const getProjectPosition = (project: Project) => {
    // 简化的地图投影：将经纬度转换为像素坐标
    const mapWidth = mapRef.current?.offsetWidth || 375;
    const mapHeight = mapRef.current?.offsetHeight || 400;
    
    // 计算相对于中心点的偏移
    const lngOffset = (project.location.lng - mapCenter.lng) * 10000 * zoom;
    const latOffset = (mapCenter.lat - project.location.lat) * 10000 * zoom;
    
    return {
      left: mapWidth / 2 + lngOffset,
      top: mapHeight / 2 + latOffset
    };
  };

  return (
    <div ref={mapRef} className="w-full h-full relative overflow-hidden">
      {/* 地图背景 - 模拟真实地图样式 */}
      <div className="absolute inset-0 bg-[#E5E3DF]">
        {/* 道路网格 */}
        <svg className="w-full h-full">
          <defs>
            {/* 主干道 */}
            <pattern id="mainRoads" width="200" height="200" patternUnits="userSpaceOnUse">
              <line x1="0" y1="100" x2="200" y2="100" stroke="#FFFFFF" strokeWidth="4" />
              <line x1="100" y1="0" x2="100" y2="200" stroke="#FFFFFF" strokeWidth="4" />
            </pattern>
            {/* 次干道 */}
            <pattern id="secondaryRoads" width="100" height="100" patternUnits="userSpaceOnUse">
              <line x1="0" y1="50" x2="100" y2="50" stroke="#F5F4F0" strokeWidth="2" />
              <line x1="50" y1="0" x2="50" y2="100" stroke="#F5F4F0" strokeWidth="2" />
            </pattern>
            {/* 建筑区块 */}
            <pattern id="buildings" width="50" height="50" patternUnits="userSpaceOnUse">
              <rect x="2" y="2" width="20" height="20" fill="#D4D2CE" opacity="0.3" />
              <rect x="28" y="2" width="20" height="20" fill="#D4D2CE" opacity="0.3" />
              <rect x="2" y="28" width="20" height="20" fill="#D4D2CE" opacity="0.3" />
              <rect x="28" y="28" width="20" height="20" fill="#D4D2CE" opacity="0.3" />
            </pattern>
            {/* 绿地 */}
            <pattern id="parks" width="150" height="150" patternUnits="userSpaceOnUse">
              <circle cx="75" cy="75" r="40" fill="#C8E6C9" opacity="0.5" />
            </pattern>
          </defs>
          
          {/* 应用图案 */}
          <rect width="100%" height="100%" fill="url(#buildings)" />
          <rect width="100%" height="100%" fill="url(#parks)" />
          <rect width="100%" height="100%" fill="url(#secondaryRoads)" />
          <rect width="100%" height="100%" fill="url(#mainRoads)" />
        </svg>

        {/* 河流 */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <path
            d="M 0,200 Q 150,180 300,200 T 600,200"
            stroke="#A3D5E8"
            strokeWidth="30"
            fill="none"
            opacity="0.4"
          />
        </svg>
      </div>

      {/* 地图中心标记（当前位置） */}
      <div 
        className="absolute w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-lg transition-all duration-500"
        style={{
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 10
        }}
      >
        <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-75"></div>
      </div>

      {/* 项目标记 */}
      {mockProjects.map((project) => {
        const position = getProjectPosition(project);
        const isSelected = selectedProject?.id === project.id;
        
        return (
          <button
            key={project.id}
            onClick={() => onProjectSelect(project)}
            className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
              isSelected ? 'scale-125 z-20' : 'z-10 hover:scale-110'
            }`}
            style={{
              left: `${position.left}px`,
              top: `${position.top}px`
            }}
          >
            <div
              className={`p-2.5 rounded-full border-2 shadow-lg ${getProjectColor(project)} ${
                isSelected ? 'ring-4 ring-blue-300 shadow-xl' : ''
              }`}
            >
              {getProjectIcon(project)}
            </div>
            {isSelected && (
              <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 whitespace-nowrap bg-white px-3 py-1.5 rounded-lg shadow-lg text-sm font-medium border border-gray-200">
                {project.name}
                <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white border-l border-t border-gray-200 rotate-45"></div>
              </div>
            )}
          </button>
        );
      })}

      {/* 图例 */}
      <div className="absolute bottom-4 left-4 bg-white bg-opacity-95 backdrop-blur-sm rounded-lg shadow-sm p-4 text-xs z-10 border border-gray-100">
        <div className="text-xs text-gray-500 mb-3 tracking-wide uppercase">图例</div>
        <div className="space-y-2.5">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 bg-gray-900 rounded-full flex items-center justify-center">
              <Star className="w-3 h-3 text-white" fill="currentColor" strokeWidth={1.5} />
            </div>
            <span className="text-gray-700 font-light text-xs">标杆项目</span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 bg-gray-800 rounded-full flex items-center justify-center">
              <Building2 className="w-3 h-3 text-white" strokeWidth={1.5} />
            </div>
            <span className="text-gray-700 font-light text-xs">商业建筑</span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 bg-gray-700 rounded-full flex items-center justify-center">
              <Home className="w-3 h-3 text-white" strokeWidth={1.5} />
            </div>
            <span className="text-gray-700 font-light text-xs">住宅建筑</span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 bg-gray-800 rounded-full flex items-center justify-center">
              <Landmark className="w-3 h-3 text-white" strokeWidth={1.5} />
            </div>
            <span className="text-gray-700 font-light text-xs">公共建筑</span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 bg-gray-700 rounded-full flex items-center justify-center">
              <Factory className="w-3 h-3 text-white" strokeWidth={1.5} />
            </div>
            <span className="text-gray-700 font-light text-xs">工业建筑</span>
          </div>
        </div>
      </div>
    </div>
  );
}