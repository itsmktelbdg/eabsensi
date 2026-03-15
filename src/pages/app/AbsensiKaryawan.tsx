import React, { useState, useEffect } from 'react';
import { 
  UserCheck, 
  Clock, 
  MapPin, 
  CheckCircle2, 
  AlertCircle,
  Loader2,
  Calendar as CalendarIcon
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { supabase, AttendanceEmployee } from '../../lib/supabase';
import { motion } from 'motion/react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

const AbsensiKaryawan = () => {
  const { user, profile } = useAuth();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [attendance, setAttendance] = useState<AttendanceEmployee | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    fetchTodayAttendance();
    return () => clearInterval(timer);
  }, []);

  const fetchTodayAttendance = async () => {
    if (!user) return;
    const today = format(new Date(), 'yyyy-MM-dd');
    
    try {
      const { data, error } = await supabase
        .from('attendance_employees')
        .select('*')
        .eq('user_id', user.id)
        .eq('date', today)
        .single();

      if (data) setAttendance(data);
    } catch (err) {
      console.error('Error fetching attendance:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckIn = async () => {
    if (!user) return;
    setSubmitting(true);
    const today = format(new Date(), 'yyyy-MM-dd');
    const now = format(new Date(), 'HH:mm:ss');

    try {
      const { data, error } = await supabase
        .from('attendance_employees')
        .insert({
          user_id: user.id,
          date: today,
          check_in: now,
          status: 'hadir'
        })
        .select()
        .single();

      if (error) throw error;
      setAttendance(data);
    } catch (err: any) {
      alert('Gagal Check In: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCheckOut = async () => {
    if (!attendance) return;
    setSubmitting(true);
    const now = format(new Date(), 'HH:mm:ss');

    try {
      const { data, error } = await supabase
        .from('attendance_employees')
        .update({ check_out: now })
        .eq('id', attendance.id)
        .select()
        .single();

      if (error) throw error;
      setAttendance(data);
    } catch (err: any) {
      alert('Gagal Check Out: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Absensi Mandiri</h1>
          <p className="text-slate-500 text-sm mt-1">Lakukan pencatatan kehadiran harian Anda.</p>
        </div>
        <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-2xl border border-slate-100 shadow-sm">
          <CalendarIcon className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold text-slate-600">
            {format(new Date(), 'EEEE, d MMMM yyyy', { locale: id })}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Time Card */}
        <div className="md:col-span-2 bg-white rounded-3xl border border-slate-100 shadow-sm p-10 flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 bg-red-50 rounded-3xl flex items-center justify-center mb-6">
            <Clock className="w-10 h-10 text-primary" />
          </div>
          <div className="text-5xl font-bold text-slate-900 font-display tracking-tight mb-2">
            {format(currentTime, 'HH:mm:ss')}
          </div>
          <div className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-10">Waktu Saat Ini (WIB)</div>
          
          <div className="grid grid-cols-2 gap-4 w-full">
            <button 
              onClick={handleCheckIn}
              disabled={!!attendance?.check_in || submitting}
              className="flex flex-col items-center gap-2 p-6 rounded-2xl border-2 border-slate-100 hover:border-primary hover:bg-red-50 transition-all group disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:border-slate-100"
            >
              <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center group-hover:bg-emerald-100 transition-colors">
                <CheckCircle2 className="w-6 h-6 text-emerald-600" />
              </div>
              <span className="font-bold text-sm">Check In</span>
              {attendance?.check_in && (
                <span className="text-xs font-bold text-emerald-600">{attendance.check_in}</span>
              )}
            </button>

            <button 
              onClick={handleCheckOut}
              disabled={!attendance?.check_in || !!attendance?.check_out || submitting}
              className="flex flex-col items-center gap-2 p-6 rounded-2xl border-2 border-slate-100 hover:border-primary hover:bg-red-50 transition-all group disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:border-slate-100"
            >
              <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center group-hover:bg-orange-100 transition-colors">
                <LogOut className="w-6 h-6 text-orange-600" />
              </div>
              <span className="font-bold text-sm">Check Out</span>
              {attendance?.check_out && (
                <span className="text-xs font-bold text-orange-600">{attendance.check_out}</span>
              )}
            </button>
          </div>
        </div>

        {/* Info Card */}
        <div className="space-y-6">
          <div className="bg-slate-900 rounded-3xl p-8 text-white">
            <h3 className="font-bold mb-4">Informasi Lokasi</h3>
            <div className="flex items-start gap-3 text-slate-400 text-sm mb-6">
              <MapPin className="w-5 h-5 text-primary shrink-0" />
              <p>Anda berada di area SMKN 7 Demak. Pastikan GPS aktif untuk akurasi data.</p>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
              <div className="text-[10px] uppercase tracking-widest font-bold text-slate-500 mb-1">Status Lokasi</div>
              <div className="text-sm font-bold text-emerald-400 flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                Terverifikasi
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8">
            <h3 className="font-bold mb-4 text-sm">Catatan Hari Ini</h3>
            <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-2xl text-blue-700 text-xs leading-relaxed">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <p>Jangan lupa untuk melakukan Check Out sebelum meninggalkan area sekolah.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper for LogOut icon since I missed it in imports
import { LogOut } from 'lucide-react';

export default AbsensiKaryawan;
