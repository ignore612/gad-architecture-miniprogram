import { useState } from 'react';
import { HomePage } from './components/HomePage';
import { ContactUs } from './components/ContactUs';
import { Home, Phone } from 'lucide-react';

export type ProjectType = 'commercial' | 'residential' | 'public' | 'industrial';

export interface Project {
  id: string;
  name: string;
  type: ProjectType;
  isBenchmark: boolean;
  location: {
    lat: number;
    lng: number;
    address: string;
    province: string;
    city: string;
  };
  completedYear: number;
  area: number;
  landArea?: number;
  floorAreaRatio?: number;
  imageUrl: string;
  images: string[];
  drawings?: string[];
  description: string;
  client?: string;
  architecturalDesigners?: string[];
  technicalDesigners?: string[];
  photographer?: string;
  leadDesigner?: string; // 主创设计师
}

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'contact'>('home');

  return (
    <div className="h-screen w-full flex flex-col bg-gray-50">
      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        {currentPage === 'home' ? <HomePage /> : <ContactUs />}
      </div>

      {/* Bottom Navigation */}
      <nav className="bg-white border-t border-gray-100 px-4 py-2">
        <div className="flex items-center justify-around max-w-md mx-auto">
          <button
            onClick={() => setCurrentPage('home')}
            className={`flex flex-col items-center gap-1 px-6 py-2 rounded-lg transition-all ${
              currentPage === 'home'
                ? 'text-gray-900 bg-gray-50'
                : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            <Home className="w-5 h-5" strokeWidth={1.5} />
            <span className="text-xs font-light">首页</span>
          </button>
          
          <button
            onClick={() => setCurrentPage('contact')}
            className={`flex flex-col items-center gap-1 px-6 py-2 rounded-lg transition-all ${
              currentPage === 'contact'
                ? 'text-gray-900 bg-gray-50'
                : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            <Phone className="w-5 h-5" strokeWidth={1.5} />
            <span className="text-xs font-light">联系我们</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

export default App;