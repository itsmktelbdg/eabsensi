import React, { useState, useEffect } from 'react';
import { 
  Database, 
  Search, 
  Download, 
  Filter, 
  Loader2, 
  Calendar as CalendarIcon,
  CheckCircle2,
  XCircle,
  Clock
} from 'lucide-react';
import { supabase } from '../../../lib/supabase';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

const RekapSiswa = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any[]>([]);
  const [selectedClass, setSelectedClass] = useState('XII RPL 1');
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));

  const classes = ['X TKJ 1', 'X RPL 1', 'X MM 1', 'XI TKJ 1', 'XI RPL 1', 'XI MM 1', 'XII TKJ 1', 'XII RPL 1', 'XII MM 1'];

  useEffect(() => {
    fetchRekap();
  }, [selectedClass, selectedDate]);

  const fetchRekap = async () => {
    setLoading(true);
    try {
      const { data: attendance, error } = await supabase
        .from('attendance_students')
        .select(`
          *,
          students (name, nis, class),
          profiles:teacher_id (full_name)
        `)
        .eq('date', selectedDate)
        .eq('students.class', selectedClass);

      if (error) throw error;
      // Filter out nulls from join
      setData(attendance?.filter(a => a.students) || []);
    } catch (err) {
      console.error('Error fetching rekap:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Rekap Absensi Siswa</h1>
          <p className="text-slate-500 text-sm mt-1">Laporan kehadiran siswa per hari.</p>
        </div>
        <div className="flex items-center gap-4">
          <input 
            type="date" 
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-white border border-slate-200 rounded-xl py-2 px-4 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          <select 
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="bg-white border border-slate-200 rounded-xl py-2 px-4 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none cursor-pointer"
          >
            {classes.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <button className="bg-slate-900 text-white px-6 py-2 rounded-xl font-bold text-sm hover:bg-black transition-all shadow-md flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-100">
              <Database className="w-5 h-5 text-primary" />
            </div>
            <div>
              <div className="font-bold text-slate-900">Laporan Kehadiran - {selectedClass}</div>
              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                {format(new Date(selectedDate), 'EEEE, d MMMM yyyy', { locale: id })}
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] uppercase tracking-widest font-bold text-slate-400 border-b border-slate-50">
                <th className="px-8 py-4">NIS</th>
                <th className="px-4 py-4">Nama Siswa</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4">Guru Pengabsen</th>
                <th className="px-4 py-4">Catatan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-8 py-20 text-center">
                    <Loader2 className="w-8 h-8 text-primary animate-spin mx-auto" />
                  </td>
                </tr>
              ) : data.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-8 py-20 text-center text-slate-400 italic">
                    Tidak ada data absensi untuk tanggal dan kelas ini.
                  </td>
                </tr>
              ) : (
                data.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-4 text-sm font-semibold text-slate-600">{item.students.nis}</td>
                    <td className="px-4 py-4 text-sm font-bold text-slate-900">{item.students.name}</td>
                    <td className="px-4 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        item.status === 'hadir' ? 'bg-emerald-50 text-emerald-600' :
                        item.status === 'izin' ? 'bg-blue-50 text-blue-600' :
                        item.status === 'sakit' ? 'bg-orange-50 text-orange-600' :
                        'bg-red-50 text-red-600'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm text-slate-500 font-medium">{item.profiles?.full_name || 'System'}</td>
                    <td className="px-4 py-4 text-xs text-slate-400 italic">{item.notes || '-'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RekapSiswa;
