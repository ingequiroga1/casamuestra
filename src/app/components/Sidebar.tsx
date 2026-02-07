import { Home, Plus, User } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const navItems = [
    { id: 'properties', label: 'Properties', icon: Home },
    { id: 'add-property', label: 'Add Property', icon: Plus },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <aside className="w-64 bg-white border-r border-[#E5E7EB] h-screen sticky top-0">
      <div className="p-6">
        <h2 className="text-xl font-semibold text-[#2563EB]" style={{ fontFamily: 'Inter, sans-serif' }}>
          InmoClean
        </h2>
      </div>
      
      <nav className="px-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors
                ${isActive 
                  ? 'bg-[#2563EB] text-white' 
                  : 'text-[#6B7280] hover:bg-[#F3F4F6]'
                }
              `}
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
