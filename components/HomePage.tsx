import { useState } from 'react';
import { MapView } from './MapView';
import { ProjectList } from './ProjectList';
import { SearchDialog } from './SearchDialog';
import { ProjectDetail } from './ProjectDetail';
import { Project } from '../App';
import { Search, SlidersHorizontal } from 'lucide-react';
import { mockProjects } from '../data/projects';

export function HomePage() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [detailProject, setDetailProject] = useState<Project | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleProjectSelect = (project: Project) => {
    setSelectedProject(project);
    setDetailProject(project);
  };

  const handleProjectChange = (project: Project) => {
    setSelectedProject(project);
    setDetailProject(project);
    // 关闭当前详情，然后重新打开新项目详情
    setTimeout(() => {
      setDetailProject(project);
    }, 100);
  };

  const handleQuickSearch = () => {
    if (!searchQuery.trim()) {
      return;
    }

    const query = searchQuery.toLowerCase();
    const results = mockProjects.filter(
      p =>
        p.name.toLowerCase().includes(query) ||
        p.location.address.toLowerCase().includes(query) ||
        p.location.city.toLowerCase().includes(query) ||
        p.location.province.toLowerCase().includes(query)
    );

    if (results.length > 0) {
      handleProjectSelect(results[0]);
    } else {
      alert('未找到相关项目');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleQuickSearch();
    }
  };

  return (
    <div className="h-full w-full flex flex-col bg-gray-50">
      {/* Header with Search */}
      <header className="bg-white border-b border-gray-100 px-4 py-2 z-10">
        <div className="flex items-center gap-2">
          {/* 搜索输入框 */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="搜索项目"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-gray-800 focus:border-gray-800 transition-all font-light bg-white"
            />
          </div>

          {/* 搜索按钮 */}
          <button
            onClick={handleQuickSearch}
            className="p-2 bg-gray-900 hover:bg-gray-800 text-white rounded-lg transition-colors"
            aria-label="搜索"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* 高级搜索按钮 */}
          <button
            onClick={() => setSearchOpen(true)}
            className="p-2 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 rounded-lg transition-colors"
            aria-label="高级搜索"
          >
            <SlidersHorizontal className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Map Section */}
      <div className="flex-1 relative">
        <MapView 
          selectedProject={selectedProject}
          onProjectSelect={handleProjectSelect}
        />
      </div>

      {/* Project List Section */}
      <div className="bg-white border-t border-gray-100">
        <ProjectList 
          onProjectSelect={handleProjectSelect}
          selectedProject={selectedProject}
        />
      </div>

      {/* Search Dialog */}
      <SearchDialog 
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onProjectSelect={(project) => {
          handleProjectSelect(project);
          setSearchOpen(false);
        }}
      />

      {/* Project Detail */}
      <ProjectDetail 
        project={detailProject}
        onClose={() => setDetailProject(null)}
        onProjectSelect={handleProjectChange}
      />
    </div>
  );
}