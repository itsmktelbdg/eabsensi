import React from 'react';
import { 
  Users, 
  UserCheck, 
  ClipboardList, 
  TrendingUp,
  Calendar,
  Clock,
  GraduationCap
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'motion/react';

const Dashboard = () => {
  const { profile } = useAuth();
  const today = new Date().toLocaleDateString('id-ID', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  const stats = [
    { label: 'Total Siswa', value: '842', icon: Users, color: 'bg-blue-500' },
    { label: 'Hadir Hari Ini', value: '798', icon: UserCheck, color: 'bg-emerald-500' },
    { label: 'Izin/Sakit', value: '24', icon: ClipboardList, color: 'bg-orange-500' },
    { label: 'Persentase', value: '94%', icon: TrendingUp, color: 'bg-purple-500' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Halo, {profile?.full_name || 'User'}</h1>
          <p className="text-slate-500 text-sm mt-1">Selamat datang kembali di dashboard E-Absensi.</p>
        </div>
        <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-2xl border border-slate-100 shadow-sm">
          <Calendar className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold text-slate-600">{today}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm"
          >
            <div className={`w-12 h-12 ${stat.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-slate-100`}>
              <stat.icon className="text-white w-6 h-6" />
            </div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{stat.label}</div>
            <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-100 shadow-sm p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-lg">Aktivitas Terbaru</h3>
            <button className="text-primary text-xs font-bold hover:underline">Lihat Semua</button>
          </div>
          <div className="space-y-6">
            {[1, 2, 3, 4].map((_, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5 text-slate-400" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-bold text-slate-900">Absensi Siswa Kelas XII RPL 1</div>
                  <div className="text-xs text-slate-500">Oleh: Bpk. Ahmad Subarjo</div>
                </div>
                <div className="text-xs font-bold text-slate-400">10:24 AM</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-primary rounded-3xl shadow-xl shadow-red-100 p-8 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="font-bold text-xl mb-4">Pengumuman Sekolah</h3>
            <p className="text-red-100 text-sm leading-relaxed mb-6">
              Rapat koordinasi guru akan dilaksanakan pada hari Senin, 16 Maret 2026 pukul 13:00 WIB di Ruang Aula.
            </p>
            <button className="bg-white text-primary px-6 py-3 rounded-xl font-bold text-sm hover:bg-red-50 transition-colors">
              Baca Selengkapnya
            </button>
          </div>
          <GraduationCap className="absolute -bottom-10 -right-10 w-48 h-48 text-white/10 rotate-12" />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
