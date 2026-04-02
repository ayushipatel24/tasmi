import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { useAppContext } from '../AppProvider';

export function HowItWorksSection() {
  const { t, darkMode } = useAppContext();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const templates = [
    { name: 'SaaS Platform', nav: 'Features • Pricing • Login', hero: 'Build Faster', heroSub: 'The ultimate tool for modern teams to collaborate and ship.', btn: 'Get Started' },
    { name: 'Portfolio', nav: 'Work • About • Contact', hero: 'Creative Studio', heroSub: 'Award-winning design and development agency based in NY.', btn: 'View Work' },
    { name: 'Ecommerce', nav: 'Shop • Brands • Cart', hero: 'Summer Collection', heroSub: 'Explore the latest trends and styles for the season.', btn: 'Shop Now' },
  ];

  const steps = [
    {
      title: 'Choose Template',
      content: (
        <div className="w-full relative overflow-hidden h-full flex items-center pt-2">
          <motion.div
            animate={{ x: [0, -384] }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            className="flex gap-4 whitespace-nowrap pl-2"
          >
            {[...templates, ...templates, ...templates].map((t, i) => (
              <div
                key={i}
                className={`h-[4.8rem] w-28 rounded-md shrink-0 flex flex-col overflow-hidden relative group transition-colors duration-500 shadow-lg ${darkMode ? 'bg-[#0a0a0a] border border-white/10' : 'bg-white border border-indigo-100 shadow-indigo-100/50'}`}
              >
                {/* Navbar */}
                <div className={`h-3 border-b flex justify-between items-center px-1.5 w-full transition-colors duration-500 ${darkMode ? 'border-white/5 bg-white/[0.02]' : 'border-indigo-50 bg-indigo-50/30'}`}>
                  <div className={`text-[4px] font-bold tracking-widest ${darkMode ? 'text-white' : 'text-slate-900'}`}>{t.name}</div>
                  <div className={`text-[3px] ${darkMode ? 'text-white/40' : 'text-slate-400'}`}>{t.nav}</div>
                </div>
                {/* Hero */}
                <div className="flex-1 flex flex-col items-center justify-center p-1 relative">
                  {/* Background glow based on index */}
                  <div className={`absolute inset-0 opacity-20 bg-gradient-to-br ${i % 3 === 0 ? 'from-purple-500' : i % 3 === 1 ? 'from-blue-500' : 'from-emerald-500'} to-transparent`} />
                  <h3 className={`text-[6.5px] font-bold mb-0.5 relative z-10 uppercase tracking-tight ${darkMode ? 'text-white' : 'text-slate-800'}`}>{t.hero}</h3>
                  <p className={`text-[3px] text-center leading-[1.2] max-w-[85%] mb-1.5 relative z-10 whitespace-normal ${darkMode ? 'text-white/50' : 'text-slate-600'}`}>{t.heroSub}</p>
                  <div className={`text-[3.5px] px-1.5 py-0.5 rounded-[2px] font-semibold relative z-10 shadow-md ${darkMode ? 'bg-white text-black' : 'bg-indigo-600 text-white'}`}>{t.btn}</div>
                </div>
              </div>
            ))}
          </motion.div>
          {/* Fading Edges */}
          <div className={`absolute top-0 bottom-0 left-0 w-8 bg-gradient-to-r pointer-events-none transition-colors duration-500 ${darkMode ? 'from-[#141414] to-transparent' : 'from-[#fafcff] to-transparent'}`} />
          <div className={`absolute top-0 bottom-0 right-0 w-8 bg-gradient-to-l pointer-events-none transition-colors duration-500 ${darkMode ? 'from-[#141414] to-transparent' : 'from-[#fafcff] to-transparent'}`} />
        </div>
      ),
    },
    {
      title: 'Customize',
      content: (
        <div className={`w-full h-[85%] relative border rounded-md overflow-hidden flex mt-2 shadow-2xl transition-colors duration-500 ${darkMode ? 'border-white/10 bg-[#0a0a0a]' : 'border-purple-200 bg-white'}`}>
          {/* Left Panel: Toolbar/Editor */}
          <div className={`w-[30%] h-full border-r p-1.5 flex flex-col gap-1.5 relative z-10 transition-colors duration-500 ${darkMode ? 'border-white/10 bg-[#111]' : 'border-purple-100 bg-purple-50/50'}`}>
            <div className={`text-[3.5px] uppercase tracking-widest mb-0.5 font-semibold ${darkMode ? 'text-white/40' : 'text-purple-400'}`}>Text Style</div>
            <div className={`w-full h-3 border rounded-[2px] flex items-center px-1 shadow-inner transition-colors duration-500 ${darkMode ? 'border-white/10 bg-black' : 'border-purple-200 bg-white'}`}>
              <motion.div animate={{ opacity: [1, 1, 0, 1] }} transition={{ duration: 4, repeat: Infinity }} className={`text-[4px] font-mono ${darkMode ? 'text-white/90' : 'text-slate-800'}`}>
                Welcome to<span className={`animate-pulse ${darkMode ? 'text-white/50' : 'text-purple-300'}`}>|</span>
              </motion.div>
            </div>

            <div className={`text-[3.5px] uppercase tracking-widest mt-1.5 mb-0.5 font-semibold ${darkMode ? 'text-white/40' : 'text-purple-400'}`}>Theme Color</div>
            <div className="flex gap-1 w-full justify-between">
              {['#10b981', '#a855f7', '#3b82f6'].map((color, i) => (
                <motion.div
                  key={i}
                  animate={{ borderColor: i === 1 ? (darkMode ? ['#333', '#fff', '#333'] : ['#e9d5ff', '#a855f7', '#e9d5ff']) : (darkMode ? '#333' : '#e9d5ff') }}
                  transition={{ duration: 4, repeat: Infinity, times: [0, 0.5, 1] }}
                  className="w-3.5 h-3.5 rounded-full border-[1.5px] p-[1px] cursor-default"
                >
                  <div className="w-full h-full rounded-full shadow-inner" style={{ backgroundColor: color }}></div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Panel: Live Preview */}
          <div className={`flex-1 relative overflow-hidden transition-colors duration-500 ${darkMode ? 'bg-[#050505]' : 'bg-slate-50'}`}>
            {/* Dynamic Background Glow */}
            <motion.div
              animate={{ opacity: [0.1, 0.35, 0.1], background: ['radial-gradient(circle, #10b98140, transparent)', 'radial-gradient(circle, #a855f740, transparent)', 'radial-gradient(circle, #10b98140, transparent)'] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0"
            />

            {/* Live Navbar */}
            <div className={`w-full h-3 border-b flex items-center px-2 justify-between backdrop-blur-md transition-colors duration-500 ${darkMode ? 'border-white/5' : 'border-purple-100 bg-white/50'}`}>
              <div className={`text-[3px] font-bold tracking-widest ${darkMode ? 'text-white' : 'text-slate-900'}`}>BRAND</div>
              <div className="flex gap-1">
                <div className={`w-2 h-0.5 rounded-full ${darkMode ? 'bg-white/20' : 'bg-purple-200'}`}></div>
                <div className={`w-2 h-0.5 rounded-full ${darkMode ? 'bg-white/20' : 'bg-purple-200'}`}></div>
              </div>
            </div>

            {/* Live Hero */}
            <div className="w-full h-full flex flex-col items-center justify-center pb-4 relative z-10">
              <motion.div
                animate={{ color: darkMode ? ['#fff', '#a855f7', '#fff'] : ['#1e293b', '#a855f7', '#1e293b'] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="text-[6.5px] font-bold mb-1.5 text-center leading-[1.1] tracking-tight drop-shadow-sm"
              >
                Welcome to
                <br />Our Platform
              </motion.div>
              <motion.div
                animate={{ backgroundColor: ['#10b981', '#a855f7', '#10b981'] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="px-2.5 py-1 rounded-[2px] text-[3.5px] font-semibold text-white shadow-lg"
              >
                Get Started
              </motion.div>
            </div>

            {/* Editor Cursor */}
            <motion.div
              animate={{ x: [10, 35, 15, 10], y: [20, 15, 25, 20] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute z-20 top-0 left-0 drop-shadow-xl"
            >
              <svg width="10" height="10" viewBox="0 0 24 24" fill={darkMode ? "white" : "black"} xmlns="http://www.w3.org/2000/svg">
                <path d="M3 3L10.07 19.97L13.58 13.58L19.97 10.07L3 3Z" stroke={darkMode ? "black" : "white"} strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </motion.div>
          </div>
        </div>
      ),
    },
    {
      title: 'Save & Publish',
      content: (
        <div className={`relative w-full h-[85%] mt-2 flex flex-col items-center justify-center p-2 rounded-md border overflow-hidden shadow-inner transition-colors duration-500 ${darkMode ? 'border-white/10 bg-[#0a0a0a]' : 'border-indigo-100 bg-indigo-50/50'}`}>
          <div className={`absolute inset-0 pointer-events-none transition-colors duration-500 ${darkMode ? 'bg-gradient-to-br from-white/[0.04] to-transparent' : 'bg-gradient-to-br from-indigo-500/[0.05] to-transparent'}`} />

          {/* Action Bar */}
          <div className={`flex gap-2 p-1.5 rounded-md border shadow-2xl items-center relative z-10 w-[85%] justify-between transition-colors duration-500 ${darkMode ? 'bg-[#161616] border-white/10' : 'bg-white border-indigo-200'}`}>
            <div className="flex items-center gap-1 pl-0.5">
              <div className="w-1.5 h-1.5 rounded-full bg-red-400"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-yellow-400"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-green-400"></div>
            </div>

            <div className="flex gap-1.5 items-center">
              <motion.div
                animate={{ scale: [1, 0.95, 1, 1, 1], backgroundColor: darkMode ? ['#222', '#333', '#222', '#222', '#222'] : ['#f1f5f9', '#e2e8f0', '#f1f5f9', '#f1f5f9', '#f1f5f9'] }}
                transition={{ duration: 4, repeat: Infinity, times: [0, 0.1, 0.2, 0.5, 1] }}
                className={`px-2 py-0.5 rounded-[2px] text-[4.5px] font-medium cursor-default border flex items-center gap-1 shadow-sm transition-colors duration-500 ${darkMode ? 'text-white/80 border-white/10' : 'text-slate-600 border-slate-200'}`}
              >
                <span>Save</span>
              </motion.div>

              <motion.div
                animate={{ scale: [1, 1, 1, 0.95, 1], boxShadow: darkMode ? ['none', 'none', '0 0 10px rgba(255,255,255,0.4)', '0 0 4px rgba(255,255,255,0.8)', 'none'] : ['none', 'none', '0 0 10px rgba(79,70,229,0.4)', '0 0 4px rgba(79,70,229,0.8)', 'none'], backgroundColor: darkMode ? ['#fff', '#fff', '#fff', '#ddd', '#fff'] : ['#4f46e5', '#4f46e5', '#4f46e5', '#4338ca', '#4f46e5'] }}
                transition={{ duration: 4, repeat: Infinity, times: [0, 0.2, 0.5, 0.6, 1] }}
                className={`px-2.5 py-0.5 rounded-[2px] text-[4.5px] font-bold cursor-default flex items-center shadow-md ${darkMode ? 'text-black' : 'text-white'}`}
              >
                🚀 Publish
              </motion.div>
            </div>
          </div>

          <motion.div
            animate={{ opacity: [0, 0, 1, 1, 0], y: [5, 5, 0, 0, -5] }}
            transition={{ duration: 4, repeat: Infinity, times: [0, 0.1, 0.2, 0.4, 0.5] }}
            className={`absolute bottom-3 border text-[4px] px-2 py-1 rounded-full font-medium flex items-center gap-1 shadow-lg backdrop-blur-sm transition-colors duration-500 ${darkMode ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-emerald-50 border-emerald-200 text-emerald-600'}`}
          >
            ✓ Changes saved successfully
          </motion.div>

          <motion.div
            animate={{ x: [-10, 22, 22, 48, 48, -10], y: [15, 0, 0, 0, 0, 15] }}
            transition={{ duration: 4, repeat: Infinity, times: [0, 0.1, 0.2, 0.5, 0.6, 1], ease: 'easeInOut' }}
            className="absolute z-20 mt-[-12px] ml-[-10px] drop-shadow-xl pt-[-10px]"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill={darkMode ? "white" : "black"} xmlns="http://www.w3.org/2000/svg">
              <path d="M3 3L10.07 19.97L13.58 13.58L19.97 10.07L3 3Z" stroke={darkMode ? "black" : "white"} strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
          </motion.div>
        </div>
      ),
    },
    {
      title: 'Your Website',
      content: (
        <div className={`relative w-full h-[85%] mt-2 rounded-md border flex flex-col overflow-hidden shadow-2xl transition-colors duration-500 ${darkMode ? 'border-white/20 bg-[#121212]' : 'border-rose-200 bg-white'}`}>
          {/* Browser Top Bar */}
          <div className={`h-4 w-full flex items-center px-1.5 gap-1.5 border-b relative z-20 transition-colors duration-500 ${darkMode ? 'bg-[#1e1e1e] border-white/5' : 'bg-rose-50 border-rose-100'}`}>
            <div className="flex gap-0.5">
              <div className="w-1.5 h-1.5 rounded-full bg-[#ff5f56]"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-[#ffbd2e]"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-[#27c93f]"></div>
            </div>

            <div className={`ml-0.5 flex-1 h-2.5 rounded-[3px] border flex items-center px-1.5 overflow-hidden transition-colors duration-500 ${darkMode ? 'bg-[#0a0a0a] border-white/5' : 'bg-white border-rose-100 shadow-inner'}`}>
              <motion.div animate={{ opacity: [0, 1, 0, 0], display: ["none", "block", "none", "none"] }} transition={{ duration: 5, repeat: Infinity, times: [0, 0.5, 0.6, 1] }} className={`text-[4px] w-full flex items-center gap-1 font-mono tracking-tight transition-colors duration-500 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                <span className="text-[3.5px]">🔒</span> mybusiness.com
              </motion.div>
              <motion.div animate={{ opacity: [1, 0, 0, 1], display: ["block", "none", "none", "block"] }} transition={{ duration: 5, repeat: Infinity, times: [0, 0.5, 0.6, 1] }} className={`text-[4px] w-full flex items-center font-mono tracking-tight transition-colors duration-500 ${darkMode ? 'text-white/50' : 'text-slate-500'}`}>
                google.com/search
              </motion.div>
            </div>
          </div>

          {/* Canvas Engine */}
          <div className={`flex-1 w-full relative overflow-hidden transition-colors duration-500 ${darkMode ? 'bg-[#111]' : 'bg-slate-50'}`}>
            <motion.div animate={{ opacity: [1, 1, 0, 0, 1], zIndex: [10, 10, 0, 0, 10] }} transition={{ duration: 5, repeat: Infinity, times: [0, 0.35, 0.5, 0.9, 1] }} className="absolute inset-0 bg-white flex flex-col p-2">
              <div className="flex items-center gap-1.5 border-b border-black/10 pb-1 w-full mb-1">
                <div className="flex gap-[0.5px]">
                  <span className="text-[6px] font-bold text-[#4285F4]">G</span><span className="text-[6px] font-bold text-[#EA4335]">o</span><span className="text-[6px] font-bold text-[#FBBC05]">o</span><span className="text-[6px] font-bold text-[#4285F4]">g</span><span className="text-[6px] font-bold text-[#34A853]">l</span><span className="text-[6px] font-bold text-[#EA4335]">e</span>
                </div>
                <div className="h-2.5 flex-1 rounded-full border border-black/20 bg-white flex items-center px-1.5 shadow-inner mt-0.5">
                  <motion.span animate={{ width: ['0%', '100%', '100%', '0%'] }} transition={{ duration: 5, repeat: Infinity, times: [0, 0.15, 0.5, 1] }} className="text-[4px] text-black overflow-hidden whitespace-nowrap inline-block font-sans">My Business Website</motion.span>
                  <span className="text-[4px] animate-pulse ml-[0.5px] text-black/50">|</span>
                </div>
              </div>
              <motion.div animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 5, repeat: Infinity, times: [0, 0.15, 0.4, 1] }} className="flex flex-col gap-1.5 mt-0.5">
                <div className="flex flex-col"><span className="text-[3.5px] font-medium text-black/60 font-sans tracking-tight">https://mybusiness.com</span><span className="text-[5px] text-[#1a0dab] font-semibold hover:underline cursor-pointer font-sans leading-tight mt-[0.5px]">My Business - Official Website</span><span className="text-[3.5px] text-[#4d5156] leading-snug mt-[0.5px] font-sans">Welcome to My Business. We build products that empower individuals to reach their goals quickly and safely.</span></div>
                <div className="flex flex-col opacity-50"><span className="text-[3px] font-medium text-black/50 font-sans">https://directory.com › my-business</span><span className="text-[4px] text-[#1a0dab] font-semibold leading-tight mt-[0.5px]">Reviews for My Business</span></div>
              </motion.div>
              <motion.div animate={{ x: [30, 12, 12, 30], y: [20, 14, 14, 20], scale: [1, 1, 0.9, 1], opacity: [0, 1, 1, 0] }} transition={{ duration: 5, repeat: Infinity, times: [0, 0.2, 0.35, 1] }} className="absolute z-50 drop-shadow-md">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="black" xmlns="http://www.w3.org/2000/svg"><path d="M3 3L10.07 19.97L13.58 13.58L19.97 10.07L3 3Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round" /></svg>
              </motion.div>
            </motion.div>

            <motion.div animate={{ y: ["40px", "40px", "0px", "0px", "40px"], opacity: [0, 0, 1, 1, 0] }} transition={{ duration: 5, repeat: Infinity, times: [0, 0.4, 0.5, 0.9, 1] }} className={`absolute inset-0 flex flex-col z-0 transition-colors duration-500 ${darkMode ? 'bg-[#0f172a]' : 'bg-[#f8fafc]'}`}>
              <div className={`absolute inset-0 w-full h-full transition-colors duration-500 ${darkMode ? 'bg-gradient-to-br from-indigo-500/20 to-purple-600/30' : 'bg-gradient-to-br from-blue-300/20 to-indigo-400/20'}`} />
              <div className={`h-4 border-b flex justify-between items-center px-2 backdrop-blur-md relative z-10 transition-colors duration-500 ${darkMode ? 'border-white/10 bg-white/5' : 'border-slate-200/50 bg-white/70'}`}>
                <div className={`text-[4px] font-bold tracking-widest transition-colors duration-500 ${darkMode ? 'text-white' : 'text-slate-900'}`}>MY BUSINESS</div>
                <div className="flex gap-1.5 items-center">
                  <span className={`text-[3.5px] font-medium transition-colors duration-500 ${darkMode ? 'text-white/70' : 'text-slate-700'}`}>Home</span><span className={`text-[3.5px] transition-colors duration-500 ${darkMode ? 'text-white/50' : 'text-slate-500'}`}>About</span><div className={`px-1.5 py-0.5 text-[3.5px] rounded-[1px] font-semibold mt-[0.5px] transition-colors duration-500 ${darkMode ? 'bg-white text-black shadow-sm' : 'bg-indigo-600 text-white shadow-md'}`}>Contact</div>
                </div>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center gap-1 relative z-10 px-2 text-center pb-2">
                <div className={`px-1.5 py-0.5 text-[3px] rounded-full border font-medium mb-0.5 transition-colors duration-500 ${darkMode ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30' : 'bg-indigo-50 text-indigo-700 border-indigo-200'}`}>Just Launched v2.0</div>
                <h1 className={`text-[7.5px] font-bold leading-[1.1] tracking-tight transition-colors duration-500 ${darkMode ? 'text-white' : 'text-slate-800'}`}>Empowering your<br />digital journey</h1>
                <p className={`text-[3.5px] mt-0.5 transition-colors duration-500 ${darkMode ? 'text-white/60' : 'text-slate-500'}`}>An incredibly realistic demo of what you built.</p>
                <div className={`mt-1.5 px-2.5 py-1 text-[4px] font-semibold rounded transition-shadow duration-500 ${darkMode ? 'bg-indigo-500 text-white shadow-[0_0_10px_rgba(99,102,241,0.6)]' : 'bg-indigo-600 text-white shadow-md'}`}>Explore Now</div>
              </div>
            </motion.div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="how-it-works" className={`scroll-mt-0 -mt-4 md:-mt-6 transition-colors duration-500 ${darkMode ? 'bg-black' : 'bg-[#fafcff]'}`}>
      <div className="relative overflow-hidden py-12 md:py-14 px-4 md:px-6">

        {/* CENTER CONTENT */}
        <div
          ref={ref}
          className="relative max-w-5xl mx-auto text-center z-10"
        >

          {/* BADGE */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
          >

          </motion.div>

          {/* HEADING */}
          <motion.h2
            initial={{ y: 30, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className={`text-xl md:text-2xl lg:text-3xl mt-4 md:mt-6 mb-10 transition-colors duration-500 ${darkMode ? 'text-white' : 'text-slate-900'}`}
            style={{
              fontFamily: "'times new romen', serif",
              fontStyle: 'italic',
              letterSpacing: '-0.04em',
              lineHeight: '0.92',
            }}
          >
            {t('how.title')} {t('how.title2')}
          </motion.h2>

          {/* CARDS */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-4 w-[860px] mx-auto">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -8 }}
                className={`p-4 h-52 border-2 rounded-xl flex flex-col backdrop-blur-xl transition-colors duration-500 ${darkMode ? 'bg-white/5 border-white/20' : 'bg-white/80 border-indigo-200 shadow-2xl shadow-indigo-500/5'}`}
              >
                <p className={`text-sm mb-2 transition-colors duration-500 ${darkMode ? 'text-white/50' : 'text-slate-600 font-medium'}`}>
                  {t(`how.step${i + 1}`)}
                </p>

                <div className="flex-1 relative flex items-center justify-center w-full mt-1">
                  <div className="w-[66%] h-[76%] absolute origin-center scale-[1.5] flex items-center justify-center">
                    {step.content}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
            className={`text-sm mt-20 transition-colors duration-500 ${darkMode ? 'text-white/60' : 'text-slate-500'}`}
          >
            {t('how.desc')}
          </motion.p>
        </div>
      </div>
    </section>
  );
}