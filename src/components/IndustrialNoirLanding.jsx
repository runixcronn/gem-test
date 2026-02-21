import React, { useState, useEffect } from 'react';
import Lenis from 'lenis'; 
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown, Terminal, Box, ShieldAlert, Cpu } from 'lucide-react';

// --- Global Styles & Fonts Injection ---
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Syne:wght@700;800&display=swap');

  :root {
    --color-noir: #0A0A0A;
    --color-crimson: #BC0000;
    --color-steel: #E0E0E0;
  }

  /* STRICT ZERO RADIUS */
  * { border-radius: 0 !important; }

  body {
    background-color: var(--color-noir);
    color: var(--color-steel);
    font-family: 'JetBrains Mono', monospace;
    overflow-x: hidden;
  }

  .font-display { font-family: 'Syne', sans-serif; }
  .font-mono { font-family: 'JetBrains Mono', monospace; }
  .text-crimson { color: var(--color-crimson); }
  .bg-crimson { background-color: var(--color-crimson); }
  .border-crimson { border-color: var(--color-crimson); }

  /* Hard Shadow */
  .hard-shadow {
    box-shadow: 6px 6px 0px var(--color-crimson);
    transition: transform 0.1s linear, box-shadow 0.1s linear;
  }
  .hard-shadow:hover {
    transform: translate(-2px, -2px);
    box-shadow: 8px 8px 0px var(--color-crimson);
  }
  .hard-shadow:active {
    transform: translate(2px, 2px);
    box-shadow: 4px 4px 0px var(--color-crimson);
  }

  /* CRT Scanline Background */
  .scanlines::before {
    content: "";
    position: fixed;
    top: 0; left: 0; width: 100%; height: 100%;
    background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06));
    background-size: 100% 2px, 3px 100%;
    pointer-events: none;
    z-index: 99;
    opacity: 0.6;
  }

  /* Sweeping Radar Line */
  @keyframes sweep {
    0% { top: -10%; }
    100% { top: 110%; }
  }
  .radar-sweep {
    position: absolute;
    width: 100%;
    height: 4px;
    background: var(--color-crimson);
    box-shadow: 0 0 15px var(--color-crimson);
    opacity: 0.3;
    animation: sweep 4s linear infinite;
    pointer-events: none;
  }

  /* OPTİMİZE EDİLMİŞ MARQUEE (KAYAN YAZI) */
  .marquee-container {
    display: flex;
    overflow: hidden;
    white-space: nowrap;
    width: 100%;
    align-items: center; /* Dikey hizalamayı eski haline getirir */
  }
  
  .animate-marquee {
    display: flex;
    flex-shrink: 0;
    min-width: 100%;
    align-items: center;
    /* PERFORMANS: Tarayıcıya animasyonu önceden bildirir ve GPU kullanımını zorlar */
    will-change: transform; 
    animation: marquee 14s linear infinite; 
  }

  /* translate3d kullanarak CPU yerine GPU gücünü kullanıyoruz (Sıfır takılma) */
  @keyframes marquee {
    from { transform: translate3d(0, 0, 0); }
    to { transform: translate3d(-100%, 0, 0); }
  }
`;

// --- Framer Motion Variants ---
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 }
  }
};

const hardSnap = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: { 
    opacity: 1, scale: 1, y: 0,
    transition: { type: "tween", duration: 0.15, ease: "linear" } 
  }
};

const glitchText = {
  hidden: { opacity: 0, x: -10, filter: "blur(4px)" },
  visible: {
    opacity: 1, x: 0, filter: "blur(0px)",
    transition: { duration: 0.4, ease: "steps(4)" }
  },
};

const flickerVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: [0, 1, 0, 1, 0.5, 1],
    transition: { duration: 0.5, ease: "linear" }
  }
};

export default function IndustrialNoirLanding() {
  const [activeAccordion, setActiveAccordion] = useState(0);

  // --- Lenis Setup ---
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  const features = [
    { id: 0, title: "YAPISAL BÜTÜNLÜK", desc: "Hata toleransı sıfır. Sistem çökmelerine karşı donanım yedekliliği agresif bir şekilde zorunlu kılınmıştır." },
    { id: 1, title: "DÜŞÜK GECİKMELİ ÇALIŞTIRMA", desc: "Doğrudan sinir ağı hızları. Kusursuz ve anında komut yanıtı için sınırda (edge) veri işleme." },
    { id: 2, title: "TERMİNAL ŞİFRELEME", desc: "Kuantum dirençli algoritmaların arkasına gizlenmiş varlıklar. Yetkisiz erişim girişimleri kalıcı olarak sonlandırılır." },
  ];

  return (
    <>
      <style>{globalStyles}</style>
      <div className="min-h-screen relative scanlines select-none bg-noir">

        {/* === 1. Hero Section === */}
        <section className="min-h-screen flex flex-col justify-center relative border-b-2 border-crimson pt-20 p-6 md:p-12 lg:p-24 overflow-hidden">
          <div className="radar-sweep z-0"></div>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1A1A1A_1px,transparent_1px),linear-gradient(to_bottom,#1A1A1A_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none z-0"></div>
          
          <motion.div 
            className="relative z-10 max-w-5xl"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={flickerVariant} className="flex items-center gap-2 mb-6 font-mono text-crimson text-sm font-bold tracking-widest uppercase">
              <Cpu size={16} /> <span className="animate-pulse">SİSTEM GEÇERSİZ KILMA BAŞLATILDI</span>
            </motion.div>

             <motion.h1 className="font-display text-5xl md:text-8xl lg:text-[9rem] font-extrabold uppercase leading-[0.8] tracking-tighter mb-8">
              {["STANDARTLARI", "YENİDEN", "BELİRLE"].map((word, i) => (
                <motion.span key={i} className="block relative text-steel hover:text-white transition-colors" variants={glitchText}>
                  {word} 
                </motion.span>
              ))}
            </motion.h1>

            <motion.p variants={hardSnap} className="font-mono text-steel/70 text-lg md:text-xl max-w-lg mb-12 border-l-4 border-crimson pl-4 bg-[#111] py-4 pr-4">
              Esnek kısıtlamaları reddet. Mutlak hassasiyeti benimse. Yüksek performans taleplerinin acımasız gerçekliği için tasarlandı.
            </motion.p>

            <motion.button
              variants={hardSnap}
              whileHover={{ scale: 1.05, skewX: -2, filter: "invert(1)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-crimson text-noir font-display font-bold text-xl md:text-2xl px-12 py-6 uppercase tracking-widest flex items-center gap-4 hard-shadow group"
            >
              ÇEKİRDEĞİ BAŞLAT <ArrowRight className="group-hover:translate-x-3 transition-transform" />
            </motion.button>
          </motion.div>
        </section>

        {/* === Warning Tape Marquee (Yüksekliği korundu & Optimize edildi) === */}
        <div className="border-b border-[#1A1A1A] bg-crimson text-noir py-2 relative z-10 marquee-container">
          <div className="animate-marquee font-display font-bold text-lg tracking-widest uppercase">
            {[...Array(6)].map((_, i) => (
              <span key={`set1-${i}`} className="mx-6">
                /// SIFIR YARIÇAP ZORUNLUDUR /// UYUMSUZ BİRİMLER İMHA EDİLECEKTİR 
              </span>
            ))}
          </div>
          <div className="animate-marquee font-display font-bold text-lg tracking-widest uppercase" aria-hidden="true">
            {[...Array(6)].map((_, i) => (
              <span key={`set2-${i}`} className="mx-6">
                /// SIFIR YARIÇAP ZORUNLUDUR /// UYUMSUZ BİRİMLER İMHA EDİLECEKTİR 
              </span>
            ))}
          </div>
        </div>

        {/* === 2. Manifesto Section === */}
        <section className="py-32 p-6 border-b border-[#1A1A1A] bg-[#0F0F0F]">
          <motion.div 
            className="max-w-5xl mx-auto text-center"
            initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} variants={staggerContainer}
          >
            <h2 className="font-display text-3xl md:text-6xl font-bold uppercase leading-tight tracking-wide">
              <motion.span variants={hardSnap} className="block">Sıradan tasarım kalıplarını</motion.span>
              <motion.span variants={hardSnap} className="block text-crimson mb-4">yıkmak için varız.</motion.span>
              <motion.span variants={hardSnap} className="block text-xl md:text-4xl text-steel/60">Hız bir seçenek değil;</motion.span>
              <motion.span variants={flickerVariant} className="block text-crimson bg-noir border border-crimson p-2 mt-2 inline-block shadow-[4px_4px_0px_#E0E0E0]">ZORUNLULUKTUR.</motion.span>
            </h2>
          </motion.div>
        </section>

        {/* === 3. Product Grid (Bento) === */}
        <section className="py-32 p-6 border-b border-[#1A1A1A]">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
              className="mb-12 flex items-center gap-4 border-b border-[#333] pb-4"
            >
               <Box className="text-crimson" size={32}/>
               <h3 className="font-display text-3xl uppercase">ANA MODÜLLER // V.4.0</h3>
            </motion.div>
           
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-3 grid-rows-[auto] md:grid-rows-2 gap-6"
            >
              <motion.div variants={hardSnap} className="md:col-span-2 md:row-span-2 border border-crimson bg-noir p-8 flex flex-col justify-between min-h-[400px] relative group hover:bg-crimson hover:text-noir transition-colors duration-100">
                <div className="absolute top-0 right-0 p-2 bg-crimson text-noir group-hover:bg-noir group-hover:text-crimson font-mono text-xs font-bold uppercase transition-colors">BİRİNCİL ÜNİTE</div>
                <div>
                   <ShieldAlert size={48} className="text-crimson group-hover:text-noir mb-6" />
                   <h4 className="font-display text-4xl uppercase mb-4">AĞIR HİZMET ALTYAPISI</h4>
                   <p className="font-mono text-steel/70 group-hover:text-noir/80 max-w-md">Aşırı yüklere dayanacak şekilde inşa edildi. Sıfır esneme mimarisi, maksimum baskı altında stabiliteyi garanti eder.</p>
                </div>
              </motion.div>

              <motion.div variants={hardSnap} whileHover={{ scale: 1.02, backgroundColor: "#111" }} className="border border-[#333] hover:border-crimson bg-noir p-6 flex flex-col justify-between min-h-[240px] cursor-crosshair">
                <Terminal size={32} className="text-crimson mb-4" />
                 <h4 className="font-display text-2xl uppercase mb-2">KOMUT SATIRI ARAYÜZÜ</h4>
                 <p className="font-mono text-xs text-steel/70">Güvenli terminal üzerinden doğrudan çekirdek erişimi.</p>
                 <motion.div initial={{ width: 0 }} whileInView={{ width: "100%" }} transition={{ delay: 0.5, duration: 1 }} className="mt-4 h-1 bg-crimson"></motion.div>
              </motion.div>

              <motion.div variants={hardSnap} whileHover={{ scale: 1.02, backgroundColor: "#111" }} className="border border-[#333] hover:border-crimson bg-noir p-6 flex flex-col justify-between min-h-[240px] cursor-crosshair">
                 <h4 className="font-display text-2xl uppercase mb-2">VERİ PARÇALAMA</h4>
                 <p className="font-mono text-xs text-steel/70">Anında erişim için dağıtık depolama protokolü.</p>
                 <div className="mt-4 w-full h-4 border border-[#333] flex">
                    <motion.div initial={{ width: "0%" }} whileInView={{ width: "75%" }} transition={{ duration: 1.5, ease: "steps(10)" }} className="h-full bg-crimson"></motion.div>
                 </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* === 4. Interactive Accordion === */}
        <section className="py-32 p-6 border-b border-[#1A1A1A] bg-[#0F0F0F]">
          <div className="max-w-4xl mx-auto">
            <motion.h3 
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="font-display text-3xl uppercase mb-12 text-crimson"
            >
              OPERASYONEL ÖZELLİKLER
            </motion.h3>
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="space-y-4">
              {features.map((feature, index) => {
                const isActive = activeAccordion === index;
                
                return (
                  <motion.div 
                    variants={hardSnap}
                    key={feature.id}
                    className="border-b border-[#333] bg-noir overflow-hidden"
                  >
                    <button 
                      onClick={() => setActiveAccordion(isActive ? null : index)}
                      className={`w-full text-left p-6 flex items-center justify-between transition-colors duration-150 border-l-4 ${isActive ? 'border-crimson bg-[#111]' : 'border-transparent hover:bg-[#151515]'}`}
                    >
                      <h4 className={`font-display text-xl md:text-2xl uppercase tracking-wide transition-colors ${isActive ? 'text-white' : 'text-steel'}`}>
                        {feature.title}
                      </h4>
                      <motion.div
                        animate={{ rotate: isActive ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown className={isActive ? 'text-crimson' : 'text-steel/50'} />
                      </motion.div>
                    </button>
                    
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                        >
                          <div className="p-6 pt-0 font-mono text-steel/80 text-sm md:text-base border-l-4 border-crimson bg-[#111]">
                            <p>{feature.desc}</p>
                            <div className="mt-4 text-xs text-crimson uppercase tracking-[0.2em] opacity-80">
                              /// SİSTEM ONAYLI
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* === 5. Contact & Footer === */}
        <section className="py-32 p-6 bg-noir relative overflow-hidden">
          <div className="max-w-3xl mx-auto relative z-10">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="mb-12 text-center">
              <motion.h2 variants={hardSnap} className="font-display text-4xl md:text-5xl uppercase font-bold mb-4">İLETİŞİM BAŞLAT</motion.h2>
              <motion.p variants={hardSnap} className="font-mono text-steel/70">Güvenli hat aktif. Gereksinimleri ilet.</motion.p>
            </motion.div>

            <motion.form initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div variants={hardSnap} className="group relative">
                  <label className="font-mono text-xs uppercase text-crimson mb-2 block ml-1">/ KİMLİK (ÇAĞRI KODU)</label>
                  <input type="text" placeholder="İSİM VEYA KOD" className="w-full bg-[#111] border-2 border-[#333] p-4 font-mono text-steel placeholder-[#555] focus:border-crimson focus:outline-none transition-colors shadow-none focus:shadow-[4px_4px_0px_#BC0000]" />
                </motion.div>
                <motion.div variants={hardSnap} className="group relative">
                  <label className="font-mono text-xs uppercase text-crimson mb-2 block ml-1">/ FREKANS (E-POSTA)</label>
                  <input type="email" placeholder="E-POSTA ADRESİ" className="w-full bg-[#111] border-2 border-[#333] p-4 font-mono text-steel placeholder-[#555] focus:border-crimson focus:outline-none transition-colors shadow-none focus:shadow-[4px_4px_0px_#BC0000]" />
                 </motion.div>
              </div>
              <motion.div variants={hardSnap}>
                <label className="font-mono text-xs uppercase text-crimson mb-2 block ml-1">/ İLETİM PARAMETRELERİ (MESAJ)</label>
                <textarea rows={5} placeholder="BRİFİNG DETAYLARI..." className="w-full bg-[#111] border-2 border-[#333] p-4 font-mono text-steel placeholder-[#555] focus:border-crimson focus:outline-none transition-colors shadow-none focus:shadow-[4px_4px_0px_#BC0000] resize-none"></textarea>
              </motion.div>

              <motion.button
                variants={hardSnap}
                whileHover={{ scale: 1.01, backgroundColor: "#FFF", color: "#0A0A0A" }}
                whileTap={{ scale: 0.99 }}
                className="w-full bg-crimson text-noir font-display font-bold text-xl p-6 uppercase tracking-widest hard-shadow transition-colors"
                type="button"
              >
                VERİYİ İLET
              </motion.button>
            </motion.form>

            <motion.div 
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 }}
              className="mt-32 pt-8 border-t-2 border-[#1A1A1A] flex flex-col md:flex-row justify-between items-center font-mono text-xs text-[#555] uppercase text-center md:text-left gap-4"
            >
               <p>© 2026 ENDÜSTRİYEL SİSTEMLER A.Ş.</p>
               <p className="text-crimson/50">TÜM HAKLARI SAKLIDIR // SIFIR YARIÇAP UYGULANDI</p>
            </motion.div>
          </div>
           <div className="absolute bottom-0 right-0 w-1/3 h-full bg-crimson opacity-5 [mask-image:linear-gradient(to_left,#000,transparent)] pointer-events-none"></div>
        </section>

      </div>
    </>
  );
}