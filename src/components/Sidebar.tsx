import React from 'react';
import { 
  LayoutDashboard, 
  UserCheck, 
  Users, 
  ClipboardList, 
  UserCog, 
  LogOut,
  GraduationCap,
  ChevronRight,
  Database
} from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Sidebar = () => {
  const { profile, signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  const menuItems = [
    { 
      label: 'Dashboard', 
      icon: LayoutDashboard, 
      path: '/app/dashboard',
      roles: ['admin', 'guru', 'staff']
    },
    { 
      label: 'Absensi Mandiri', 
      icon: UserCheck, 
      path: '/app/absensi-karyawan',
      roles: ['admin', 'guru', 'staff']
    },
    { 
      label: 'Absensi Siswa', 
      icon: ClipboardList, 
      path: '/app/absensi-siswa',
      roles: ['admin', 'guru']
    },
    { 
      label: 'Rekap Karyawan', 
      icon: Database, 
      path: '/app/rekap/karyawan',
      roles: ['admin']
    },
    { 
      label: 'Rekap Siswa', 
      icon: Database, 
      path: '/app/rekap/siswa',
      roles: ['admin', 'guru']
    },
    { 
      label: 'Data Siswa', 
      icon: Users, 
      path: '/app/data-siswa',
      roles: ['admin']
    },
    { 
      label: 'User Management', 
      icon: UserCog, 
      path: '/app/users',
      roles: ['admin']
    },
  ];

  const filteredMenu = menuItems.filter(item => 
    profile && item.roles.includes(profile.role)
  );

  return (
    <aside className="w-72 bg-white border-r border-slate-100 flex flex-col h-screen fixed left-0 top-0 z-40">
      <div className="p-8">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-red-100">
            <GraduationCap className="text-white w-6 h-6" />
          </div>
          <div>
            <div className="font-bold text-slate-900 leading-tight">E-Absensi</div>
            <div className="text-[10px] uppercase tracking-widest font-bold text-slate-400">SMKN 7 Demak</div>
          </div>
        </div>

        <nav className="space-y-2">
          {filteredMenu.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => cn(
                "flex items-center justify-between p-4 rounded-2xl transition-all group",
                isActive 
                  ? "bg-primary text-white shadow-lg shadow-red-100" 
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5" />
                <span className="font-semibold text-sm">{item.label}</span>
              </div>
              <ChevronRight className={cn(
                "w-4 h-4 transition-transform",
                "group-hover:translate-x-1"
              )} />
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-8 border-t border-slate-50">
        <div className="bg-slate-50 rounded-2xl p-4 mb-4">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Role Anda</div>
          <div className="font-bold text-primary capitalize">{profile?.role || 'User'}</div>
        </div>
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 p-4 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all font-semibold text-sm"
        >
          <LogOut className="w-5 h-5" />
          Keluar Sistem
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
