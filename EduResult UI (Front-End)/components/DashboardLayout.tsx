import { ReactNode, useState } from 'react';
import { Button } from './ui/button';
import { Home, Users, GraduationCap, FileText, Settings, LogOut, Menu, X } from 'lucide-react';
import { UserRole } from '../App';

interface DashboardLayoutProps {
  role: UserRole;
  userName: string;
  currentPage: string;
  children: ReactNode;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export function DashboardLayout({ role, userName, currentPage, children, onNavigate, onLogout }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const getNavItems = () => {
    switch (role) {
      case 'admin':
        return [
          { icon: Home, label: 'Home', page: 'dashboard' },
          { icon: Users, label: 'Manage Teachers', page: 'teachers' },
          { icon: Users, label: 'Manage Parents', page: 'parents' },
          { icon: FileText, label: 'View Results', page: 'results' },
          { icon: Settings, label: 'Settings', page: 'settings' },
        ];
      case 'teacher':
        return [
          { icon: GraduationCap, label: 'My Class', page: 'dashboard' },
          { icon: FileText, label: 'Input Results', page: 'input-results' },
          { icon: Settings, label: 'Settings', page: 'settings' },
        ];
      case 'parent':
        return [
          { icon: GraduationCap, label: 'My Wards', page: 'dashboard' },
          { icon: Settings, label: 'Settings', page: 'settings' },
        ];
      default:
        return [];
    }
  };

  const navItems = getNavItems();

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex">
      {/* Mobile Menu Button - Only show when sidebar is closed */}
      {!sidebarOpen && (
        <Button
          variant="ghost"
          size="icon"
          className="fixed top-4 left-4 z-50 lg:hidden bg-white border border-[#E5E5E5] shadow-md"
          onClick={() => setSidebarOpen(true)}
        >
          <Menu className="w-5 h-5" />
        </Button>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 h-screen w-64 bg-[#111111] text-white flex flex-col transition-transform duration-300 z-40 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Close button for mobile - Inside sidebar */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 lg:hidden text-white hover:bg-white/10"
          onClick={() => setSidebarOpen(false)}
        >
          <X className="w-5 h-5" />
        </Button>

        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <span className="text-[#111111] font-bold">ER</span>
            </div>
            <div>
              <h1 className="font-bold">EduResult</h1>
              <p className="text-xs text-white/60 capitalize">{role} Portal</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.page;
            return (
              <button
                key={item.page}
                onClick={() => {
                  onNavigate(item.page);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive ? 'bg-white text-[#111111]' : 'hover:bg-white/10'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Info & Logout */}
        <div className="p-4 border-t border-white/10">
          <div className="mb-3 px-4">
            <p className="text-sm font-medium">{userName}</p>
            <p className="text-xs text-white/60 capitalize">{role}</p>
          </div>
          <Button
            variant="ghost"
            className="w-full justify-start text-white hover:bg-white/10"
            onClick={onLogout}
          >
            <LogOut className="w-4 h-4 mr-3" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-6 lg:p-8 pt-16 lg:pt-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}