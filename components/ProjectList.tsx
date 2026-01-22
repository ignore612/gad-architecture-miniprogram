import { useState, useEffect } from 'react';
import { Project } from '../App';
import { getProjectsByDistance, calculateDistance } from '../data/projects';
import { MapPin, Calendar, Maximize2, Star } from 'lucide-react';

interface ProjectListProps {
  onProjectSelect: (project: Project) => void;
  selectedProject: Project | null;
}

export function ProjectList({ onProjectSelect, selectedProject }: ProjectListProps) {
  const [userLocation] = useState({ lat: 39.9042, lng: 116.4074 });
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const sortedProjects = getProjectsByDistance(
      userLocation.lat,
      userLocation.lng
    );
    setProjects(sortedProjects.slice(0, 5)); // 显示最近的5个项目
  }, [userLocation]);

  const getDistance = (project: Project): string => {
    const distance = calculateDistance(
      userLocation.lat,
      userLocation.lng,
      project.location.lat,
      project.location.lng
    );
    
    if (distance < 1) {
      return `${(distance * 1000).toFixed(0)}m`;
    }
    return `${distance.toFixed(1)}km`;
  };

  const getTypeLabel = (type: string): string => {
    const labels: Record<string, string> = {
      commercial: '商业建筑',
      residential: '住宅建筑',
      public: '公共建筑',
      industrial: '工业建筑'
    };
    return labels[type] || type;
  };

  return (
    <div className="h-64 overflow-y-auto bg-white">
      <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
        <h2 className="text-xs text-gray-500 tracking-wide uppercase flex items-center gap-2">
          <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
          附近项目
        </h2>
      </div>
      
      <div className="divide-y divide-gray-100">
        {projects.map((project) => (
          <button
            key={project.id}
            onClick={() => onProjectSelect(project)}
            className={`w-full p-4 flex gap-3 hover:bg-gray-50 transition-colors text-left ${
              selectedProject?.id === project.id ? 'bg-gray-50' : ''
            }`}
          >
            {/* 项目图片 */}
            <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
              <img
                src={project.imageUrl}
                alt={project.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* 项目信息 */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h3 className="text-sm font-light text-gray-900 flex items-center gap-1.5">
                  {project.name}
                  {project.isBenchmark && (
                    <Star className="w-3 h-3 text-gray-800 flex-shrink-0" fill="currentColor" strokeWidth={1.5} />
                  )}
                </h3>
                <span className="text-xs font-light text-gray-500 whitespace-nowrap">
                  {getDistance(project)}
                </span>
              </div>
              
              <div className="flex items-center gap-3 text-xs text-gray-500 mb-2">
                <span className="inline-flex items-center gap-1 font-light">
                  <Calendar className="w-3 h-3" strokeWidth={1.5} />
                  {project.completedYear}年
                </span>
                <span className="inline-flex items-center gap-1 font-light">
                  <Maximize2 className="w-3 h-3" strokeWidth={1.5} />
                  {(project.area / 10000).toFixed(1)}万㎡
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-light bg-gray-100 text-gray-700 border border-gray-200">
                  {getTypeLabel(project.type)}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}