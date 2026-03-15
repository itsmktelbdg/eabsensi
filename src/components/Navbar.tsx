import React from 'react';
import { Bell, Search, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { profile, user } = useAuth();

  return (
    <header className="h-20 bg-white border-b border-slate-100 fixed top-0 right-0 left-72 z-30 px-8 flex items-center justify-between">
      <div className="flex items-center gap-4 bg-slate-50 px-4 py-2 rounded-xl w-96 border border-slate-100">
        <Search className="w-4 h-4 text-slate-400" />
        <input 
          type="text" 
          placeholder="Cari data..." 
          className="bg-transparent border-none focus:outline-none text-sm w-full"
        />
      </div>

      <div className="flex items-center gap-6">
        <button className="relative p-2 text-slate-400 hover:text-slate-900 transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white"></span>
        </button>
        
        <div className="h-10 w-[1px] bg-slate-100"></div>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <div className="text-sm font-bold text-slate-900">{profile?.full_name || user?.email}</div>
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{profile?.role}</div>
          </div>
          <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center border border-slate-200">
            <UserIcon className="w-5 h-5 text-slate-400" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
