'use client';
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, LineChart, Package, Search, ShoppingBag, Zap, CheckCircle2, BookOpen, MapPin, Calendar, Headphones, Star } from 'lucide-react';
import { useAppContext } from '../AppProvider';

// Random detailed mockups to simulate actual website templates
const CardTemplates = [
  // Type 0: Analytics Dashboard
  ({ darkMode }: { darkMode: boolean }) => (
    <div className={`w-[360px] h-[240px] rounded-2xl backdrop-blur-xl border p-4 flex flex-col gap-3 overflow-hidden pointer-events-auto transition-colors ${darkMode ? 'bg-[#0B0F19]/90 border-white/10 text-white shadow-[0_0_30px_rgba(0,0,0,0.8)] hover:border-blue-500/50' : 'bg-white/80 border-indigo-100 text-slate-800 shadow-2xl shadow-indigo-500/10 hover:border-indigo-300'}`}>
      {/* Top Navigation */}
      <div className={`flex items-center justify-between pb-2 border-b ${darkMode ? 'border-white/5' : 'border-indigo-50'}`}>
        <div className="flex items-center gap-2">
          <div className={`w-6 h-6 rounded-md flex items-center justify-center ${darkMode ? 'bg-blue-500' : 'bg-indigo-500'}`}>
            <LineChart size={12} className="text-white" />
          </div>
          <span className="text-xs font-semibold">Pulse Analytics</span>
        </div>
        <div className="flex items-center gap-3">
          <Search size={12} className={darkMode ? "text-gray-400" : "text-gray-400"} />
          <div
            className={`w-5 h-5 rounded-full bg-cover bg-center border ${darkMode ? 'border-white/20' : 'border-indigo-100'}`}
            style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100)' }}
          ></div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="flex gap-2">
        <div className={`flex-1 rounded-lg p-2 border ${darkMode ? 'bg-white/5 border-white/5' : 'bg-indigo-50/50 border-indigo-50'}`}>
          <span className={`text-[9px] uppercase tracking-wide ${darkMode ? 'text-gray-400' : 'text-slate-500'}`}>Total Revenue</span>
          <div className="text-sm font-bold mt-1">$45,231.89</div>
          <div className="text-[9px] text-emerald-500 mt-1 flex items-center gap-1">+14.5%</div>
        </div>
        <div className={`flex-1 rounded-lg p-2 border ${darkMode ? 'bg-white/5 border-white/5' : 'bg-indigo-50/50 border-indigo-50'}`}>
          <span className={`text-[9px] uppercase tracking-wide ${darkMode ? 'text-gray-400' : 'text-slate-500'}`}>Active Users</span>
          <div className="text-sm font-bold mt-1">2,405</div>
          <div className="text-[9px] text-emerald-500 mt-1 flex items-center gap-1">+5.2%</div>
        </div>
      </div>

      {/* Main Chart Area */}
      <div className={`flex-1 rounded-lg border p-2 relative overflow-hidden flex flex-col ${darkMode ? 'bg-white/5 border-white/5' : 'bg-indigo-50/30 border-indigo-50'}`}>
        <div className="flex justify-between items-center mb-2">
          <span className={`text-[10px] ${darkMode ? 'text-gray-300' : 'text-slate-600'}`}>Audience Growth</span>
          <span className={`text-[9px] px-1.5 py-0.5 rounded ${darkMode ? 'bg-white/10 text-gray-300' : 'bg-white text-slate-500 shadow-sm'}`}>This Week</span>
        </div>
        {/* Faux Chart */}
        <div className="flex-1 flex items-end gap-1 px-1 mt-auto">
          {[30, 50, 40, 70, 55, 80, 65, 90].map((h, i) => (
            <div key={i} className={`flex-1 rounded-t-sm ${darkMode ? 'bg-blue-500/80' : 'bg-indigo-400'}`} style={{ height: `${h}%` }}></div>
          ))}
        </div>
      </div>
    </div>
  ),

  // Type 1: E-Commerce Storefront
  ({ darkMode }: { darkMode: boolean }) => (
    <div className={`w-[320px] h-[360px] rounded-2xl p-0 flex flex-col overflow-hidden pointer-events-auto transition-shadow ${darkMode ? 'bg-[#111] text-white shadow-[0_0_40px_rgba(0,0,0,0.8)] border border-white/10' : 'bg-white text-black shadow-2xl shadow-rose-500/10 border border-rose-100'}`}>
      {/* Promo banner */}
      <div className={`w-full text-[9px] text-center py-1 font-medium ${darkMode ? 'bg-rose-500 text-white' : 'bg-rose-50 text-rose-600'}`}>
        FREE SHIPPING ON ORDERS OVER $50
      </div>
      {/* Header */}
      <div className={`flex items-center justify-between px-4 py-3 border-b ${darkMode ? 'border-white/10' : 'border-rose-50'}`}>
        <span className="text-sm font-black tracking-tighter">tasmi</span>
        <div className={`flex gap-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          <Search size={14} className="currentColor" />
          <ShoppingBag size={14} className="currentColor" />
        </div>
      </div>
      {/* Hero Image / Banner */}
      <div
        className="h-32 relative overflow-hidden flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=400)' }}
      >
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 text-center">
          <div className="text-[10px] font-bold text-white tracking-widest uppercase mb-1 drop-shadow-md">New Collection</div>
          <div className="text-xl font-bold mb-2 text-white drop-shadow-lg">explore our site</div>
          <div className={`text-[9px] font-semibold px-3 py-1.5 rounded-full inline-block shadow-lg ${darkMode ? 'bg-white text-black' : 'bg-rose-500 text-white'}`}>Shop Now</div>
        </div>
      </div>
      {/* Products */}
      <div className="p-3">
        <div className="text-[10px] font-bold mb-2 flex justify-between">
          <span>Trending Now</span>
          <span className="text-gray-400 font-normal">View all</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[
            { name: "Aura Classic", price: "$120" },
            { name: "Urban Runner", price: "$95" }
          ].map((p, i) => (
            <div key={i} className="flex flex-col gap-1">
              <div
                className={`h-20 rounded-lg w-full flex items-center justify-center group overflow-hidden relative bg-cover bg-center ${darkMode ? 'bg-white/5' : 'bg-gray-50'}`}
                style={{ backgroundImage: i === 0 ? 'url(https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=200)' : 'url(https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=200)' }}
              >
              </div>
              <span className="text-[9px] font-semibold">{p.name}</span>
              <span className={`text-[9px] ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{p.price}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),

  // Type 2: SaaS Landing
  ({ darkMode }: { darkMode: boolean }) => (
    <div className={`w-[380px] h-[220px] rounded-2xl backdrop-blur-xl border flex flex-col pointer-events-auto transition-colors overflow-hidden ${darkMode ? 'bg-gradient-to-br from-indigo-950 via-slate-900 to-black border-indigo-500/20 shadow-[0_0_30px_rgba(0,0,0,0.8)]' : 'bg-gradient-to-br from-purple-50 via-white to-indigo-50 border-purple-100 shadow-2xl shadow-purple-500/10'}`}>
      {/* Nav */}
      <div className={`px-5 py-3 flex justify-between items-center ${darkMode ? 'bg-black/20' : 'bg-white/50 border-b border-purple-50'}`}>
        <div className="flex gap-1.5 items-center">
          <Zap size={14} className={darkMode ? 'text-indigo-400' : 'text-purple-600'} fill="currentColor" />
          <span className={`text-xs font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>tasmi</span>
        </div>
        <div className={`flex gap-3 text-[9px] pt-0.5 ${darkMode ? 'text-gray-300' : 'text-slate-600'}`}>
          <span>Features</span>
          <span>Pricing</span>
          <span>Company</span>
        </div>
        <div className={`text-[9px] px-2 py-1 rounded-md font-semibold shadow-sm ${darkMode ? 'bg-white text-black' : 'bg-slate-900 text-white'}`}>Login</div>
      </div>
      {/* Hero */}
      <div className="flex-1 flex px-5 items-center gap-4">
        <div className="flex-1 flex flex-col justify-center gap-3">
          <div className={`inline-flex items-center gap-1 border rounded-full px-2 py-0.5 w-max ${darkMode ? 'bg-indigo-500/10 border-indigo-500/20' : 'bg-purple-100/50 border-purple-200'}`}>
            <span className={`text-[7px] font-bold px-1 rounded-sm uppercase ${darkMode ? 'bg-indigo-500 text-white' : 'bg-purple-500 text-white'}`}>Update</span>
            <span className={`text-[8px] ${darkMode ? 'text-indigo-200' : 'text-purple-700'}`}>Introducing AI Magic</span>
          </div>
          <h2 className={`text-lg font-bold leading-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Ship code <span className={`text-transparent bg-clip-text bg-gradient-to-r ${darkMode ? 'from-indigo-400 to-purple-400' : 'from-purple-600 to-indigo-600'}`}>10x faster</span>.
          </h2>
          <p className={`text-[9px] leading-relaxed max-w-[90%] ${darkMode ? 'text-gray-400' : 'text-slate-600'}`}>
            The all-in-one platform to deploy, scale, and monitor your apps seamlessly.
          </p>
          <div className="flex gap-2 mt-1">
            <div className={`text-[9px] font-bold px-3 py-1.5 rounded-lg text-center shadow-lg ${darkMode ? 'bg-white text-black' : 'bg-purple-600 text-white'}`}>Start for free</div>
            <div className={`border text-[9px] font-bold px-3 py-1.5 rounded-lg text-center flex items-center gap-1 ${darkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-purple-200 text-slate-800 shadow-sm'}`}>
              Watch Demo
            </div>
          </div>
        </div>
        {/* Floating UI element */}
        <div className={`w-[120px] h-[100px] rounded-xl border shadow-2xl p-2 relative translate-x-4 ${darkMode ? 'bg-[#0F172A] border-white/10' : 'bg-white border-purple-100'}`}>
          <div className="flex items-center gap-1 mb-2">
            <div className="w-2 h-2 rounded-full bg-red-400"></div>
            <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
            <div className="w-2 h-2 rounded-full bg-green-400"></div>
          </div>
          <div className="space-y-1.5">
            <div className="flex gap-1.5 items-center">
              <CheckCircle2 size={10} className="text-emerald-500" />
              <span className={`text-[8px] ${darkMode ? 'text-gray-300' : 'text-slate-600'}`}>Build passed</span>
            </div>
            <div className="flex gap-1.5 items-center">
              <CheckCircle2 size={10} className="text-emerald-500" />
              <span className={`text-[8px] ${darkMode ? 'text-gray-300' : 'text-slate-600'}`}>Tests successful</span>
            </div>
            <div className="flex gap-1.5 items-center">
              <Zap size={10} className="text-yellow-500" />
              <span className={`text-[8px] ${darkMode ? 'text-gray-300' : 'text-slate-600'}`}>Deploying...</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  ),

  // Type 3: Tech E-commerce
  ({ darkMode }: { darkMode: boolean }) => (
    <div className={`w-[340px] h-[340px] rounded-2xl border p-5 flex flex-col pointer-events-auto transition-colors shadow-2xl ${darkMode ? 'bg-[#0a0a0a] border-white/10' : 'bg-white border-transparent'}`}>
      <div className="flex justify-between items-center mb-4">
        <span className={`font-bold text-sm tracking-wider ${darkMode ? 'text-white' : 'text-black'}`}>TECHNOVA</span>
        <div className={`flex gap-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          <Search size={14} className="currentColor" />
          <ShoppingBag size={14} className="currentColor" />
        </div>
      </div>
      <div
        className={`flex-1 rounded-xl relative flex items-center justify-center border overflow-hidden group bg-cover bg-center ${darkMode ? 'border-white/5 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]' : 'border-gray-100 shadow-inner'}`}
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400)' }}
      >
        <div className={`absolute inset-0 transition-colors ${darkMode ? 'bg-black/30 group-hover:bg-black/10' : 'bg-black/10 group-hover:bg-transparent'}`}></div>
        <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded-md shadow-lg">
          <div className="text-[10px] text-gray-600">Nova Pro Max</div>
          <div className="text-xs font-bold text-black">$299.00</div>
        </div>
      </div>
      <div className="flex gap-2 mt-2">
        <div className={`flex-1 h-12 rounded-lg flex items-center justify-center p-2 border ${darkMode ? 'bg-white/5 border-white/5' : 'bg-gray-50 border-gray-100'}`}>
          <span className={`text-[9px] ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Noise Cancelling</span>
        </div>
        <div className={`flex-1 h-12 rounded-lg flex items-center justify-center p-2 border ${darkMode ? 'bg-white/5 border-white/5' : 'bg-gray-50 border-gray-100'}`}>
          <span className={`text-[9px] ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>40h Battery</span>
        </div>
      </div>
    </div>
  ),

  // Type 4: Blog / Magazine
  ({ darkMode }: { darkMode: boolean }) => (
    <div className={`w-[300px] h-[380px] rounded-2xl border flex flex-col pointer-events-auto transition-shadow overflow-hidden ${darkMode ? 'bg-[#1a1a1a] border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.8)]' : 'bg-[#fff] border-gray-200 shadow-2xl'}`}>
      <div className={`border-b py-3 text-center ${darkMode ? 'border-white/10' : 'border-gray-100'}`}>
        <span className={`font-serif text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>The Chronicle</span>
      </div>
      <div className="p-4 flex flex-col flex-1">
        <div
          className="w-full h-32 bg-gray-100 rounded-lg mb-3 relative overflow-hidden flex items-center justify-center bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=400)' }}
        >
          <div className={`absolute top-2 left-2 text-[7px] uppercase font-bold px-1.5 py-0.5 rounded-sm shadow-md ${darkMode ? 'bg-black/60 text-white backdrop-blur' : 'bg-white text-black'}`}>Design</div>
        </div>
        <h3 className={`font-serif font-bold text-sm leading-tight mb-1 ${darkMode ? 'text-white' : 'text-black'}`}>
          The Evolution of Minimalist Architecture in 2026
        </h3>
        <p className={`text-[9px] mb-3 line-clamp-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Exploring how modern spaces are reinventing the concept of less is more, blending organic materials with stark geometries.
        </p>
        <div className={`mt-auto space-y-2 pt-2 border-t ${darkMode ? 'border-white/10' : 'border-gray-100'}`}>
          {[1, 2].map(i => (
            <div key={i} className="flex gap-2 items-center">
              <div
                className="w-8 h-8 rounded-md bg-cover bg-center border border-black/5"
                style={{ backgroundImage: i === 1 ? 'url(https://images.unsplash.com/photo-1493612276216-ee3925520721?auto=format&fit=crop&q=80&w=100)' : 'url(https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=100)' }}
              ></div>
              <div className="flex-1">
                <div className={`text-[8px] font-bold mb-0.5 ${darkMode ? 'text-gray-200' : 'text-black'}`}>Understanding Color Theory</div>
                <div className={`text-[7px] ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>4 min read</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),

  // Type 5: Hotel / Travel Landing
  ({ darkMode }: { darkMode: boolean }) => (
    <div className={`w-[380px] h-[260px] rounded-2xl flex flex-col pointer-events-auto transition-shadow overflow-hidden relative border ${darkMode ? 'bg-[#111] border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.8)]' : 'bg-white border-blue-50 shadow-2xl shadow-blue-500/10'}`}>
      <div
        className="h-32 relative bg-cover bg-center"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=400)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/60"></div>
        <div className="absolute top-0 w-full p-4 flex justify-between items-center z-10">
          <span className="text-white font-bold tracking-widest text-xs shadow-sm">OASIS</span>
          <div className="text-white flex gap-3 text-[9px] font-medium drop-shadow">
            <span>Destinations</span>
            <span>Experiences</span>
          </div>
        </div>
        <div className="absolute bottom-6 w-full text-center z-10">
          <h2 className="text-white font-serif text-xl drop-shadow-md">Find Your Escape</h2>
        </div>
      </div>

      <div className={`mx-4 -mt-4 relative z-20 rounded-lg shadow-lg border p-2 flex items-center justify-between ${darkMode ? 'bg-[#222] border-white/10' : 'bg-white border-blue-50'}`}>
        <div className="flex items-center gap-1.5 px-2">
          <MapPin size={10} className="text-blue-500" />
          <div className="flex flex-col">
            <span className="text-[7px] text-gray-400 font-bold uppercase">Location</span>
            <span className={`text-[9px] font-medium ${darkMode ? 'text-white' : 'text-black'}`}>Maldives</span>
          </div>
        </div>
        <div className={`w-px h-6 ${darkMode ? 'bg-white/10' : 'bg-gray-100'}`}></div>
        <div className="flex items-center gap-1.5 px-2">
          <Calendar size={10} className="text-blue-500" />
          <div className="flex flex-col">
            <span className="text-[7px] text-gray-400 font-bold uppercase">Dates</span>
            <span className={`text-[9px] font-medium ${darkMode ? 'text-white' : 'text-black'}`}>Oct 12 - Oct 18</span>
          </div>
        </div>
        <div className={`px-3 py-1.5 rounded-md text-[9px] font-bold ${darkMode ? 'bg-blue-600 text-white' : 'bg-blue-600 text-white shadow-md'}`}>Search</div>
      </div>

      <div className="p-4 pt-3 flex gap-3">
        {[
          { name: "Azure Villa", price: "$450/n", rating: 5 },
          { name: "Coral Resort", price: "$320/n", rating: 4 }
        ].map((hotel, i) => (
          <div key={i} className="flex-1 flex gap-2 items-center">
            <div
              className={`w-12 h-12 rounded-lg bg-cover bg-center shadow-sm ${darkMode ? 'bg-[#333]' : 'bg-gray-100'}`}
              style={{ backgroundImage: i === 0 ? 'url(https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80&w=100)' : 'url(https://images.unsplash.com/photo-1618140052121-39fc6db33972?auto=format&fit=crop&q=80&w=100)' }}
            ></div>
            <div className="flex flex-col">
              <span className={`text-[9px] font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{hotel.name}</span>
              <div className="flex items-center gap-0.5 text-yellow-400 mb-0.5">
                {Array.from({ length: hotel.rating }).map((_, j) => <Star key={j} size={6} fill="currentColor" />)}
              </div>
              <span className={`text-[8px] ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{hotel.price}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
];

interface CardState {
  id: number;
  typeIndex: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  rotX: number;
  rotY: number;
  endRotX: number;
  endRotY: number;
  delay: number;
  duration: number;
}

export function HeroSection() {
  const { t, darkMode } = useAppContext();
  const [cards, setCards] = useState<CardState[]>([]);

  useEffect(() => {
    // Pre-generate cards to avoid hydration mismatch and allow client-side Math.random
    const newCards: CardState[] = Array.from({ length: 20 }).map((_, i) => {
      // Widen the spread for more immersive space
      const startX = (Math.random() - 0.5) * 2500;
      const startY = (Math.random() - 0.5) * 1500;

      // Determine side to veer off to
      const sideDir = startX < 0 ? -1 : 1;
      const endX = startX + sideDir * (1000 + Math.random() * 800);
      const endY = startY + (Math.random() - 0.5) * 800;

      const rotX = (Math.random() - 0.5) * 60;
      const rotY = (Math.random() - 0.5) * 60;

      const endRotX = rotX + (Math.random() - 0.5) * 50;
      const endRotY = rotY + sideDir * (30 + Math.random() * 40);

      // Duration between 20s and 35s for variation in speed
      const duration = 20 + Math.random() * 15;
      // Stagger delays so the screen starts full 
      const delay = -(Math.random() * 35);

      return {
        id: i,
        typeIndex: Math.floor(Math.random() * CardTemplates.length),
        startX, startY, endX, endY,
        rotX, rotY, endRotX, endRotY,
        delay, duration
      };
    });
    setCards(newCards);
  }, []);

  return (
    <section className={`relative w-full h-screen overflow-hidden flex items-center justify-center transition-colors duration-500 ${darkMode ? 'bg-black' : 'bg-[#fafcff]'}`}>
      {/* Background Gradient */}
      <div className={`absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] transition-colors duration-500 ${darkMode ? 'from-indigo-950/20 via-black to-black' : 'from-indigo-50/80 via-purple-50/40 to-[#fafcff]'}`} />

      {/* Additional subtle colorful orbs for light mode */}
      {!darkMode && (
        <>
          <div className="absolute top-[20%] left-[20%] w-96 h-96 bg-purple-200/40 rounded-full blur-3xl pointer-events-none mix-blend-multiply" />
          <div className="absolute bottom-[20%] right-[20%] w-96 h-96 bg-rose-200/40 rounded-full blur-3xl pointer-events-none mix-blend-multiply" />
          <div className="absolute top-[40%] right-[30%] w-64 h-64 bg-blue-200/40 rounded-full blur-3xl pointer-events-none mix-blend-multiply" />
        </>
      )}

      {/* 3D Scene Container */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
      >
        {cards.map((card) => {
          const Template = CardTemplates[card.typeIndex];

          return (
            <div
              key={card.id}
              className="absolute left-1/2 top-1/2"
              style={{
                '--startX': `${card.startX}px`,
                '--startY': `${card.startY}px`,
                '--endX': `${card.endX}px`,
                '--endY': `${card.endY}px`,
                '--rotX': `${card.rotX}deg`,
                '--rotY': `${card.rotY}deg`,
                '--endRotX': `${card.endRotX}deg`,
                '--endRotY': `${card.endRotY}deg`,
                animation: `floatCards ${card.duration}s linear ${card.delay}s infinite`,
                transformStyle: 'preserve-3d',
                willChange: 'transform, opacity, filter',
              } as React.CSSProperties}
            >
              <div style={{ transform: 'scale(0.8)', transformOrigin: 'center' }}>
                <Template darkMode={darkMode} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Keyframes for the animation */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes floatCards {
          0% {
            transform: translate(-50%, -50%) translate3d(var(--startX), var(--startY), -6000px) rotateX(var(--rotX)) rotateY(var(--rotY));
            opacity: 0;
            filter: blur(12px);
          }
          15% {
            opacity: 1;
            filter: blur(4px);
          }
          75% {
            transform: translate(-50%, -50%) translate3d(var(--startX), var(--startY), -500px) rotateX(var(--rotX)) rotateY(var(--rotY));
            opacity: 1;
            filter: blur(0px);
          }
          100% {
            transform: translate(-50%, -50%) translate3d(var(--endX), var(--endY), 900px) rotateX(var(--endRotX)) rotateY(var(--endRotY));
            opacity: 0;
            filter: blur(10px);
          }
        }
      `}} />

      {/* Overlay to dim the flying cards behind the text slightly and highlight the center */}
      <div className={`absolute inset-0 pointer-events-none z-10 transition-colors duration-500 ${darkMode ? 'bg-black/30' : 'bg-white/20 backdrop-blur-[1px]'}`} />
      <div className={`absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-from)_0%,var(--tw-gradient-via)_40%,transparent_80%)] pointer-events-none z-10 transition-colors duration-500 ${darkMode ? 'from-black/80 via-black/40' : 'from-white/90 via-white/50'}`} />

      {/* Hero Content */}
      <motion.div
        className="relative z-20 flex flex-col items-center text-center px-6 max-w-4xl"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
      >
        {/* Wrapper to prevent structure shift when string lengths make title 2 lines */}
        <div className="flex items-center justify-center min-h-[160px] md:min-h-[180px] lg:min-h-[140px] mb-6 w-full">
          <h1 className={`text-7xl md:text-7xl lg:text-6xl font-normal tracking-tight leading-[1.05] drop-shadow-2xl transition-colors duration-500 w-full ${darkMode ? 'text-white/80' : 'text-slate-800'}`}>
            {t('hero.title')} <span className="font-bold">tasmi</span>
          </h1>
        </div>

        <p className={`text-base md:text-m max-w-2xl font-extralight mb-22 drop-shadow-lg transition-colors duration-500 ${darkMode ? 'text-neutral-300' : 'text-slate-600 font-light'}`}>
          {t('hero.subtitle')}
        </p>

        <a
          href="#how-it-works"
          className={`inline-flex items-center gap-2 transition-all duration-300 text-sm font-bold ${darkMode ? 'text-white/80 hover:text-white' : 'text-indigo-600 hover:text-indigo-800'}`}
        >
          {t('hero.cta')}
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </a>

      </motion.div>

      {/* Bottom fade out to next section */}
      <div className={`absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t ${darkMode ? 'from-black' : 'from-[#fafcff]'} to-transparent z-20 pointer-events-none`} />
    </section>
  );
}
