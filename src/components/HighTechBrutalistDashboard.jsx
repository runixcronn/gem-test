import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  Terminal,
  Cpu,
  AlertTriangle,
  ChevronRight,
  Hash,
} from "lucide-react";

// --- Framer Motion Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20, y: 20 },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 24, mass: 0.8 },
  },
};

export default function HighTechBrutalistDashboard() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setTime(
        `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}.${now.getMilliseconds()}`,
      );
    }, 47); // Weird interval for technical feel
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#E0E0E0] font-mono selection:bg-[#BC0000] selection:text-[#0A0A0A] relative overflow-hidden cursor-crosshair flex flex-col">
      {/* Global & Injected Styles */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Oswald:wght@500;700&display=swap');
        
        .font-display { font-family: 'Oswald', sans-serif; text-transform: uppercase; }
        .font-body { font-family: 'JetBrains Mono', monospace; }
        
        /* Tactical Noise Texture */
        .bg-noise {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
          opacity: 0.04;
          mix-blend-mode: overlay;
        }

        /* CRT Scanline Effect */
        .scanlines {
          background: linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,0) 50%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.2));
          background-size: 100% 4px;
          pointer-events: none;
        }

        /* Hard Marquee Animation */
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: inline-block;
          white-space: nowrap;
          animation: marquee 8s linear infinite;
        }
      `,
        }}
      />

      {/* Atmospheric Overlays */}
      <div className="fixed inset-0 bg-noise pointer-events-none z-50"></div>
      <div className="fixed inset-0 scanlines pointer-events-none z-50"></div>

      {/* Top Header */}
      <header className="border-b border-[#1A1A1A] p-4 flex justify-between items-end relative z-10 bg-[#0A0A0A]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#BC0000] flex items-center justify-center shadow-[4px_4px_0px_#1A1A1A]">
            <Cpu className="text-[#0A0A0A]" size={28} />
          </div>
          <div>
            <h1 className="font-display text-4xl leading-none text-white tracking-tight">
              SİS.MİMAR_
            </h1>
            <p className="text-[#BC0000] text-xs font-bold tracking-widest mt-1">
              v.9.4.0 // KÖK ERİŞİMİ
            </p>
          </div>
        </div>
        <div className="text-right hidden md:block">
          <p className="text-xs text-gray-500 uppercase">Bağlantı Durumu</p>
          <p className="text-sm font-bold text-[#BC0000]">
            {time || "SENKRONİZE EDİLİYOR..."}
          </p>
        </div>
      </header>

      {/* Jagged Marquee Section */}
      <div className="border-b border-[#1A1A1A] bg-[#BC0000] text-[#0A0A0A] overflow-hidden py-1 relative z-10">
        <div className="animate-marquee font-display font-bold text-sm tracking-widest">
          <span className="mx-4">/// UYARI: SIFIR YARIÇAP ZORUNLU</span>
          <span className="mx-4">/// SİSTEM AŞIMI AKTİF</span>
          <span className="mx-4">/// UYUMSUZ VARLIKLAR SONLANDIRILACAK</span>
          <span className="mx-4">/// DAĞITIM PROTOKOLÜ BAŞLATILIYOR</span>
          <span className="mx-4">/// UYARI: SIFIR YARIÇAP ZORUNLU</span>
          <span className="mx-4">/// SİSTEM AŞIMI AKTİF</span>
          <span className="mx-4">/// UYUMSUZ VARLIKLAR SONLANDIRILACAK</span>
          <span className="mx-4">/// DAĞITIM PROTOKOLÜ BAŞLATILIYOR</span>
        </div>
      </div>

      {/* Main Blueprint Grid */}
      <main className="flex-grow p-4 md:p-8 relative z-10">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Main Hero Card (Spans 3 cols) */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-3 border border-[#1A1A1A] bg-[#0A0A0A] p-8 shadow-[6px_6px_0px_#BC0000] relative group hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[10px_10px_0px_#BC0000] transition-transform duration-75"
          >
            <div className="absolute top-0 right-0 p-2 border-l border-b border-[#1A1A1A] bg-[#111]">
              <Activity size={20} className="text-[#BC0000]" />
            </div>
            <h2 className="font-display text-6xl md:text-8xl text-white uppercase leading-[0.85] mb-6">
              Acımasız <br />{" "}
              <span className="text-[#BC0000]">Verimlilik.</span>
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-gray-400 mb-8 border-l-2 border-[#BC0000] pl-4">
              Estetik protokol başlatıldı. Yumuşak köşeler reddedildi. Ham
              yapısal bütünlük ve maksimum kontrast benimsendi. Bu arayüz konfor
              için değil, hız için tasarlandı.
            </p>
            <button className="bg-transparent border-2 border-[#BC0000] text-[#BC0000] px-8 py-3 font-bold uppercase tracking-widest hover:bg-[#BC0000] hover:text-[#0A0A0A] transition-none flex items-center gap-2">
              Komutu Çalıştır <ChevronRight size={18} />
            </button>
          </motion.div>

          {/* Stats Column (Spans 1 col) */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-1 flex flex-col gap-6"
          >
            <div className="border border-[#1A1A1A] p-6 shadow-[4px_4px_0px_#1A1A1A] flex-grow flex flex-col justify-center bg-[#0A0A0A]">
              <p className="text-xs text-gray-500 uppercase mb-2">
                Bellek Tahsisi
              </p>
              <p className="font-display text-5xl text-white">
                84.2<span className="text-xl text-[#BC0000]">TB</span>
              </p>
              <div className="w-full h-2 bg-[#1A1A1A] mt-4 relative">
                <div className="absolute top-0 left-0 h-full w-[84%] bg-[#BC0000]"></div>
              </div>
            </div>

            <div className="border border-[#1A1A1A] bg-[#BC0000] p-6 shadow-[4px_4px_0px_#1A1A1A] text-[#0A0A0A] hover:bg-white transition-none">
              <AlertTriangle size={32} className="mb-4" />
              <h3 className="font-display text-2xl uppercase leading-none mb-2">
                Kritik Arıza
              </h3>
              <p className="text-xs font-bold">
                Sektör 7 acil müdahale gerektiriyor.
              </p>
            </div>
          </motion.div>

          {/* Terminal / Logs Section (Spans 2 cols) */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-2 border border-[#1A1A1A] bg-[#111] p-0 shadow-[4px_4px_0px_#1A1A1A] flex flex-col h-64"
          >
            <div className="border-b border-[#1A1A1A] p-2 flex gap-2 items-center bg-[#0A0A0A]">
              <Terminal size={14} className="text-gray-500" />
              <span className="text-xs text-gray-500 uppercase tracking-wider">
                Sistem.Log
              </span>
            </div>
            <div className="p-4 overflow-hidden flex-grow text-xs text-gray-400 space-y-2">
              <p>
                <span className="text-[#BC0000]">[{time}]</span> root@sys:~$
                görev dizisi başlatılıyor...
              </p>
              <p>
                <span className="text-[#BC0000]">[{time}]</span> CSS
                değişkenleri enjekte ediliyor...{" "}
                <span className="text-white">TAMAM</span>
              </p>
              <p>
                <span className="text-[#BC0000]">[{time}]</span> Kenar
                yuvarlatmaları kaldırılıyor...{" "}
                <span className="text-white">TAMAM</span>
              </p>
              <p>
                <span className="text-[#BC0000]">[{time}]</span> Sert gölgeler
                derleniyor... <span className="text-white">TAMAM</span>
              </p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
              >
                _
              </motion.p>
            </div>
          </motion.div>

          {/* Action Grid (Spans 2 cols) */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-2 grid grid-cols-2 gap-4"
          >
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="border border-[#1A1A1A] bg-[#0A0A0A] p-4 flex flex-col justify-between shadow-[4px_4px_0px_#1A1A1A] hover:shadow-[4px_4px_0px_#BC0000] hover:-translate-y-0.5 hover:-translate-x-0.5 transition-transform duration-75 cursor-pointer group"
              >
                <Hash
                  size={16}
                  className="text-gray-600 group-hover:text-[#BC0000]"
                />
                <div className="mt-8">
                  <p className="text-xs text-gray-500 uppercase">Modül</p>
                  <p className="font-display text-xl text-white uppercase group-hover:text-[#BC0000]">
                    00{item}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
