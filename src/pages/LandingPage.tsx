import React from 'react';
import { motion } from 'motion/react';
import { 
  BookOpen, 
  Code2, 
  Monitor, 
  ChevronRight, 
  ShieldCheck, 
  Users, 
  GraduationCap 
} from 'lucide-react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-red-200">
                <GraduationCap className="text-white w-6 h-6" />
              </div>
              <span className="font-bold text-xl tracking-tight">SMKN 7 Demak</span>
            </div>
            <Link 
              to="/login" 
              className="bg-primary text-white px-6 py-2 rounded-full font-semibold hover:bg-primary-dark transition-all shadow-md"
            >
              Login Sistem
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase bg-red-50 text-primary rounded-full">
                SMK Pusat Keunggulan
              </span>
              <h1 className="text-5xl lg:text-7xl font-bold mb-8 leading-[1.1] tracking-tight">
                Mencetak Generasi <br />
                <span className="text-primary italic">Unggul & Berkarakter</span>
              </h1>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-xl">
                SMKN 7 Demak berkomitmen memberikan pendidikan kejuruan berkualitas tinggi dengan fasilitas modern dan kurikulum berbasis industri.
              </p>
              <div className="flex gap-4">
                <Link to="/login" className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-black transition-all flex items-center gap-2 group">
                  Mulai Absensi
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                <img 
                  src="https://picsum.photos/seed/smkn7demak/800/800" 
                  alt="SMKN 7 Demak" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-bold">Terakreditasi A</div>
                    <div className="text-xs text-slate-500">Kualitas Terjamin</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Jurusan Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Program Keahlian</h2>
            <p className="text-slate-600">3 Jurusan Unggulan di SMKN 7 Demak</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'TKJ',
                full: 'Teknik Komputer & Jaringan',
                desc: 'Mempelajari infrastruktur jaringan, server, dan keamanan siber.',
                icon: Monitor,
                color: 'bg-blue-500'
              },
              {
                title: 'RPL',
                full: 'Rekayasa Perangkat Lunak',
                desc: 'Fokus pada pengembangan aplikasi web, mobile, dan sistem informasi.',
                icon: Code2,
                color: 'bg-emerald-500'
              },
              {
                title: 'Multimedia',
                full: 'Multimedia & Desain Grafis',
                desc: 'Mempelajari produksi video, animasi, dan desain komunikasi visual.',
                icon: BookOpen,
                color: 'bg-orange-500'
              }
            ].map((j, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100"
              >
                <div className={`w-14 h-14 rounded-2xl ${j.color} flex items-center justify-center mb-6`}>
                  <j.icon className="text-white w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-2">{j.title}</h3>
                <div className="text-sm font-semibold text-primary mb-4">{j.full}</div>
                <p className="text-slate-600 text-sm leading-relaxed">{j.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <GraduationCap className="text-primary w-8 h-8" />
            <span className="font-bold text-2xl">SMKN 7 Demak</span>
          </div>
          <p className="text-slate-400 text-sm mb-8">
            Jl. Raya Demak - Kudus, Demak, Jawa Tengah.
          </p>
          <div className="pt-8 border-t border-slate-800 text-slate-500 text-xs">
            &copy; 2026 SMKN 7 Demak. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
