// components/Sidebar.jsx
import { useLocation, useNavigate } from 'react-router-dom';

const menuItems = [
  { path: '/seller-dashboard', icon: '🛍️', label: 'Mahsulotlar' },
  { path: '/seller-dashboard/supplies', icon: '📦', label: 'Ta’minlashlar' },
  { path: '/seller-dashboard/fbs-dbs', icon: '🚚', label: 'FBS/DBS' },
  { path: '/seller-dashboard/promotion', icon: '📣', label: 'Targ‘ib qilish' },
  { path: '/seller-dashboard/marketing', icon: '💰', label: 'Marketing' },
  { path: '/seller-dashboard/analytics', icon: '📊', label: 'Analitika' },
  { path: '/seller-dashboard/reports', icon: '📈', label: 'Hisobot' },
  { path: '/seller-dashboard/personal', icon: '👤', label: 'Shaxsiy ma’lumotlar' },
  { path: '/seller-dashboard/reviews', icon: '⭐', label: 'Sharhlar' },
  { path: '/seller-dashboard/chats', icon: '💬', label: 'Chatlar' },
  { path: '/seller-dashboard/services', icon: '🛠️', label: 'Xizmatlar' },
  { path: '/seller-dashboard/mediakit', icon: '📰', label: 'Mediakit' },
  { path: '/seller-dashboard/support', icon: '❓', label: 'Yordam xizmati' },
  { path: '/seller-dashboard/info', icon: 'ℹ️', label: 'Ma’lumot' },
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="w-72 bg-[#1F2937] text-white h-screen flex flex-col overflow-hidden shadow-2xl">
      
      {/* Logo va Do‘kon nomi */}
      <div className="p-6 border-b border-gray-700 flex items-center gap-3">
        <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center">
          <span className="text-[#6B3BFF] text-2xl font-bold">U</span>
        </div>
        <div>
          <div className="font-bold text-xl tracking-tight">Uzum</div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span>Parfum City</span>
            <span className="text-xs">›</span>
          </div>
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path || 
                          (item.path === '/seller-dashboard' && location.pathname === '/seller-dashboard');
          
          return (
            <div
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex items-center gap-3 px-5 py-[14px] mx-2 rounded-2xl cursor-pointer transition-all mb-1
                ${isActive 
                  ? 'bg-[#6B3BFF] text-white shadow-lg' 
                  : 'hover:bg-gray-800 text-gray-300'
                }`}
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="font-medium text-[15px]">{item.label}</span>
            </div>
          );
        })}
      </nav>

      {/* Pastki qism */}
      <div className="p-4 border-t border-gray-700 mt-auto">
        <div 
          onClick={() => alert("Chiqish amalga oshirildi")}
          className="flex items-center gap-3 px-5 py-3 text-gray-400 hover:text-white hover:bg-gray-800 rounded-2xl cursor-pointer transition"
        >
          <i className="fas fa-sign-out-alt text-lg"></i>
          <span className="font-medium">Chiqish</span>
        </div>
      </div>
    </div>
  );
}