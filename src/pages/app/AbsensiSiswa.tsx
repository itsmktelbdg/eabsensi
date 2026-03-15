import React, { useState, useEffect } from 'react';
import { 
  ClipboardList, 
  Search, 
  Filter, 
  Check, 
  X, 
  Clock, 
  AlertCircle,
  Loader2,
  ChevronRight,
  Save
} from 'lucide-react';
import { supabase, Student, AttendanceStudent } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

const AbsensiSiswa = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedClass, setSelectedClass] = useState('XII RPL 1');
  const [attendanceData, setAttendanceData] = useState<Record<string, 'hadir' | 'izin' | 'sakit' | 'alfa'>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});

  const classes = ['X TKJ 1', 'X RPL 1', 'X MM 1', 'XI TKJ 1', 'XI RPL 1', 'XI MM 1', 'XII TKJ 1', 'XII RPL 1', 'XII MM 1'];

  useEffect(() => {
    fetchStudents();
  }, [selectedClass]);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('students')
        .select('*')
        .eq('class', selectedClass)
        .order('name');

      if (error) throw error;
      setStudents(data || []);
      
      // Initialize attendance data
      const initialAttendance: any = {};
      data?.forEach(s => initialAttendance[s.id] = 'hadir');
      setAttendanceData(initialAttendance);
    } catch (err) {
      console.error('Error fetching students:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = (studentId: string, status: any) => {
    setAttendanceData(prev => ({ ...prev, [studentId]: status }));
  };

  const handleSaveAttendance = async () => {
    if (!user) return;
    setSaving(true);
    const today = format(new Date(), 'yyyy-MM-dd');

    try {
      const inserts = students.map(s => ({
        student_id: s.id,
        teacher_id: user.id,
        date: today,
        status: attendanceData[s.id],
        notes: notes[s.id] || ''
      }));

      const { error } = await supabase
        .from('attendance_students')
        .insert(inserts);

      if (error) throw error;
      alert('Absensi berhasil disimpan!');
    } catch (err: any) {
      alert('Gagal menyimpan absensi: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Absensi Siswa</h1>
          <p className="text-slate-500 text-sm mt-1">Lakukan pencatatan kehadiran siswa per kelas.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <select 
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="bg-white border border-slate-200 rounded-xl py-2 pl-10 pr-4 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none cursor-pointer"
            >
              {classes.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <button 
            onClick={handleSaveAttendance}
            disabled={saving || students.length === 0}
            className="bg-primary text-white px-6 py-2 rounded-xl font-bold text-sm hover:bg-primary-dark transition-all shadow-lg shadow-red-100 flex items-center gap-2 disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Simpan Absensi
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-100">
              <ClipboardList className="w-5 h-5 text-primary" />
            </div>
            <div>
              <div className="font-bold text-slate-900">Daftar Siswa - {selectedClass}</div>
              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                {format(new Date(), 'EEEE, d MMMM yyyy', { locale: id })}
              </div>
            </div>
          </div>
          <div className="text-xs font-bold text-slate-400">
            Total: {students.length} Siswa
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] uppercase tracking-widest font-bold text-slate-400 border-b border-slate-50">
                <th className="px-8 py-4">No</th>
                <th className="px-4 py-4">NIS</th>
                <th className="px-4 py-4">Nama Lengkap</th>
                <th className="px-4 py-4 text-center">Status Kehadiran</th>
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
              ) : students.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-8 py-20 text-center text-slate-400 italic">
                    Belum ada data siswa untuk kelas ini.
                  </td>
                </tr>
              ) : (
                students.map((student, index) => (
                  <tr key={student.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-4 text-sm font-bold text-slate-400">{index + 1}</td>
                    <td className="px-4 py-4 text-sm font-semibold text-slate-600">{student.nis}</td>
                    <td className="px-4 py-4 text-sm font-bold text-slate-900">{student.name}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center justify-center gap-2">
                        {[
                          { id: 'hadir', label: 'H', color: 'bg-emerald-500', bg: 'bg-emerald-50', text: 'text-emerald-600' },
                          { id: 'izin', label: 'I', color: 'bg-blue-500', bg: 'bg-blue-50', text: 'text-blue-600' },
                          { id: 'sakit', label: 'S', color: 'bg-orange-500', bg: 'bg-orange-50', text: 'text-orange-600' },
                          { id: 'alfa', label: 'A', color: 'bg-red-500', bg: 'bg-red-50', text: 'text-red-600' },
                        ].map((status) => (
                          <button
                            key={status.id}
                            onClick={() => handleStatusChange(student.id, status.id)}
                            className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold transition-all ${
                              attendanceData[student.id] === status.id 
                                ? `${status.color} text-white shadow-md scale-110` 
                                : `${status.bg} ${status.text} hover:scale-105`
                            }`}
                            title={status.id.toUpperCase()}
                          >
                            {status.label}
                          </button>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <input 
                        type="text" 
                        placeholder="Tambahkan catatan..."
                        value={notes[student.id] || ''}
                        onChange={(e) => setNotes(prev => ({ ...prev, [student.id]: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-100 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-primary transition-colors"
                      />
                    </td>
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

export default AbsensiSiswa;
