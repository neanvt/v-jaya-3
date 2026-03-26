/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Lottie from 'lottie-react';
import { 
  Settings, 
  Globe, 
  Cpu, 
  ShieldCheck, 
  Zap, 
  ArrowRight, 
  Download, 
  Maximize2, 
  Layers,
  Menu,
  X,
  ChevronRight,
  Sun,
  Moon,
  Plane
} from 'lucide-react';
import { cn } from './lib/utils';
import { IndustrialPart } from './components/IndustrialPart';

// Lottie animation URL for a mechanical engine/turbine
const AVIATION_LOTTIE_URL = "https://lottie.host/6770514a-7692-414d-966a-2e5e1f9a0e6a/X8E6u6zQ6Y.json";

type Theme = 'precision' | 'powerhouse';

const industries = [
  { title: "Aviation", img: "https://images.unsplash.com/photo-1559297434-fae8a1916a79?auto=format&fit=crop&q=80&w=800", isAviation: true },
  { title: "Die casting", img: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&q=80&w=800" },
  { title: "Door hardware", img: "https://images.unsplash.com/photo-1509660933844-6910e12765a0?auto=format&fit=crop&q=80&w=800" },
  { title: "Steel Fabrication", img: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800" },
  { title: "Wood & ceramic", img: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=800" },
  { title: "Plastic and Rubber Moulding", img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800" },
  { title: "Automobile & Defence", img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=800" },
  { title: "Product development & Private label products", img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800" }
];

export default function App() {
  const [theme, setTheme] = useState<Theme>('precision');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === 'precision' ? 'powerhouse' : 'precision');
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={cn(
      "min-h-screen transition-all duration-700",
      isDarkMode ? "dark" : "light"
    )}>
      {/* Navigation */}
      <nav className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        scrolled ? (isDarkMode ? "bg-black/80 backdrop-blur-md border-b border-white/10" : "bg-white/80 backdrop-blur-md border-b border-black/10") : "bg-transparent"
      )}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className={cn(
              "w-8 h-8 flex items-center justify-center font-display text-xl border-2",
              theme === 'precision' ? "border-precision-blue text-precision-blue" : "border-power-orange text-power-orange"
            )}>
              V
            </div>
            <span className={cn("font-tech font-bold tracking-widest text-lg", isDarkMode ? "text-white" : "text-black")}>JAYA</span>
          </div>

          <div className={cn("hidden md:flex items-center gap-8 text-sm font-medium tracking-widest uppercase", isDarkMode ? "text-white" : "text-black")}>
            <a href="#" className="hover:text-precision-blue transition-colors">Process</a>
            <a href="#" className="hover:text-precision-blue transition-colors">Capabilities</a>
            <a href="#" className="hover:text-precision-blue transition-colors">Industries</a>
            <a href="#" className="hover:text-precision-blue transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={toggleDarkMode}
              className={cn(
                "p-2 rounded-full transition-all",
                isDarkMode ? "bg-white/10 text-white hover:bg-white/20" : "bg-black/10 text-black hover:bg-black/20"
              )}
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button 
              onClick={toggleTheme}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-tighter transition-all",
                theme === 'precision' 
                  ? "bg-precision-blue/10 text-precision-blue border border-precision-blue/30" 
                  : "bg-power-orange/10 text-power-orange border border-power-orange/30"
              )}
            >
              {theme === 'precision' ? <Settings size={14} /> : <Zap size={14} />}
              {theme === 'precision' ? "Precision" : "Powerhouse"}
            </button>
            <button className={cn("md:hidden", isDarkMode ? "text-white" : "text-black")} onClick={() => setIsMenuOpen(true)}>
              <Menu />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className={cn("fixed inset-0 z-[60] p-8 flex flex-col", isDarkMode ? "bg-black text-white" : "bg-white text-black")}
          >
            <div className="flex justify-end">
              <button onClick={() => setIsMenuOpen(false)}><X size={32} /></button>
            </div>
            <div className="flex flex-col gap-8 mt-12 text-4xl font-display uppercase italic">
              <a href="#" onClick={() => setIsMenuOpen(false)}>Process</a>
              <a href="#" onClick={() => setIsMenuOpen(false)}>Capabilities</a>
              <a href="#" onClick={() => setIsMenuOpen(false)}>Industries</a>
              <a href="#" onClick={() => setIsMenuOpen(false)}>Contact</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        {theme === 'powerhouse' && (
          <div className="absolute inset-0 z-0">
            <video 
              autoPlay 
              muted 
              loop 
              playsInline
              className="w-full h-full object-cover opacity-40"
            >
              <source src="https://assets.mixkit.co/videos/preview/mixkit-molten-metal-poured-into-a-mold-41223-large.mp4" type="video/mp4" />
            </video>
            <div className={cn("absolute inset-0 bg-gradient-to-t via-transparent", isDarkMode ? "from-black to-black" : "from-white to-white")} />
          </div>
        )}

        <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 items-center gap-12 z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className={cn(
              "inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] mb-6",
              theme === 'precision' ? "bg-precision-blue/20 text-precision-blue" : "bg-power-orange/20 text-power-orange"
            )}>
              <Globe size={12} /> Global Engineering Excellence
            </div>
            <h1 className={cn(
              "text-6xl md:text-8xl font-display leading-[0.9] uppercase mb-8",
              theme === 'precision' ? "tracking-tight" : "tracking-tighter italic",
              isDarkMode ? "text-white" : "text-black"
            )}>
              {theme === 'precision' ? (
                <>Precision <span className="text-precision-blue">Redefined.</span><br />Quality Delivered.</>
              ) : (
                <>Building the <br /><span className="text-power-orange">Future</span> of Metal.</>
              )}
            </h1>
            <p className={cn("text-lg max-w-md mb-10 font-light leading-relaxed", isDarkMode ? "text-white/60" : "text-black/60")}>
              Transitioning high-precision manufacturing into the international market with "Engineering-as-a-Service" digital twins.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className={cn(
                "px-8 py-4 rounded-none font-tech font-bold text-xs uppercase tracking-widest transition-all flex items-center gap-2",
                theme === 'precision' ? "bg-precision-blue text-white hover:bg-blue-700" : "bg-power-orange text-black hover:bg-orange-600"
              )}>
                {theme === 'precision' ? "Explore Technical Specs" : "View Our Capabilities"}
                <ArrowRight size={16} />
              </button>
              <button className={cn("px-8 py-4 rounded-none border font-tech font-bold text-xs uppercase tracking-widest hover:bg-white/5 transition-all", isDarkMode ? "border-white/20 text-white" : "border-black/20 text-black")}>
                {theme === 'precision' ? "Request Technical Audit" : "Get a Quote Today"}
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative aspect-square flex items-center justify-center"
          >
            <div className={cn("absolute inset-0 rounded-full blur-3xl", isDarkMode ? "bg-white/5" : "bg-black/5")} />
            <div className="w-full h-full max-w-[500px] max-h-[500px]">
              <IndustrialPart color={isDarkMode ? (theme === 'precision' ? '#0066FF' : '#FF6321') : (theme === 'precision' ? '#0044CC' : '#CC4400')} />
            </div>
            
            {/* Floating Micro-labels */}
            {theme === 'precision' && (
              <div className="absolute inset-0 pointer-events-none">
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute top-1/4 left-0 glass-panel p-3 text-[10px] font-mono"
                >
                  <div className="text-precision-blue mb-1">TOLERANCE</div>
                  <div className={isDarkMode ? "text-white" : "text-black"}>± 0.005mm</div>
                </motion.div>
                <motion.div 
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 5, repeat: Infinity }}
                  className="absolute bottom-1/4 right-0 glass-panel p-3 text-[10px] font-mono"
                >
                  <div className="text-precision-blue mb-1">MATERIAL</div>
                  <div className={isDarkMode ? "text-white" : "text-black"}>AL-6061 T6</div>
                </motion.div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Industries We Serve Section */}
      <section className="py-24 bg-grid">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div>
              <h2 className={cn("text-4xl md:text-6xl font-display uppercase leading-none mb-4", isDarkMode ? "text-white" : "text-black")}>
                Industries <span className="opacity-30">We Serve</span>
              </h2>
              <p className={isDarkMode ? "text-white/50" : "text-black/50"}>Tailored engineering solutions for the world's most demanding sectors.</p>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={() => setActiveSlide(prev => Math.max(0, prev - 1))}
                className={cn("w-12 h-12 rounded-full border flex items-center justify-center cursor-pointer transition-all", isDarkMode ? "border-white/20 hover:bg-white/5 text-white" : "border-black/20 hover:bg-black/5 text-black")}
              >
                <ChevronRight size={20} className="rotate-180" />
              </button>
              <button 
                onClick={() => setActiveSlide(prev => Math.min(industries.length - 1, prev + 1))}
                className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center cursor-pointer transition-all",
                  theme === 'precision' ? "bg-precision-blue text-white" : "bg-power-orange text-black"
                )}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="relative overflow-hidden">
            <motion.div 
              animate={{ x: `-${activeSlide * 33.33}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="flex gap-8"
            >
              {industries.map((industry, i) => (
                <motion.div 
                  key={i}
                  className="min-w-[calc(33.33%-21px)] group relative h-[500px] overflow-hidden cursor-pointer glass-panel"
                >
                  <img 
                    src={industry.img} 
                    alt={industry.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 opacity-50 group-hover:opacity-100"
                  />
                  <div className={cn("absolute inset-0 bg-gradient-to-t via-transparent", isDarkMode ? "from-black/80" : "from-white/80")} />
                  
                  {industry.isAviation && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="w-full h-full p-12">
                        <Lottie 
                          animationData={null} 
                          path={AVIATION_LOTTIE_URL}
                          loop={true}
                          className="w-full h-full"
                        />
                      </div>
                    </div>
                  )}

                  <div className="absolute bottom-0 left-0 p-8 w-full">
                    <div className={cn(
                      "w-10 h-10 flex items-center justify-center mb-4 transition-colors",
                      theme === 'precision' ? "text-precision-blue" : "text-power-orange"
                    )}>
                      {industry.isAviation ? <Plane /> : <Layers />}
                    </div>
                    <h3 className={cn("text-2xl font-display uppercase tracking-wider mb-4", isDarkMode ? "text-white" : "text-black")}>{industry.title}</h3>
                    <button className={cn(
                      "px-6 py-2 text-[10px] font-bold uppercase tracking-widest transition-all",
                      isDarkMode ? "bg-white text-black hover:bg-white/80" : "bg-black text-white hover:bg-black/80"
                    )}>
                      Learn More
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product Detail Preview */}
      <section className={cn("py-24", isDarkMode ? "bg-industrial-gray/30" : "bg-gray-200")}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <div className="flex items-center gap-4 mb-8">
                <span className={cn("text-xs font-mono opacity-30", isDarkMode ? "text-white" : "text-black")}>PRODUCT ID: VJ-X1</span>
                <div className="h-px w-12 bg-current opacity-20" />
                <span className={cn(
                  "text-xs font-bold uppercase tracking-widest",
                  theme === 'precision' ? "text-precision-blue" : "text-power-orange"
                )}>Aluminum Die Cast Engine Block</span>
              </div>
              <h2 className={cn("text-4xl md:text-6xl font-display uppercase mb-8 leading-none", isDarkMode ? "text-white" : "text-black")}>
                Engineering <br /> <span className="opacity-30">The Core</span>
              </h2>
              
              <div className="space-y-6 mb-12">
                {[
                  { label: "Material", value: "ADC12 Aluminum Alloy" },
                  { label: "Process", value: "High-Pressure Die Casting" },
                  { label: "Tolerance", value: "± 0.01mm" },
                  { label: "Finish", value: "Powder Coated / Raw" }
                ].map((spec, i) => (
                  <div key={i} className={cn("flex justify-between items-center border-b pb-4", isDarkMode ? "border-white/10" : "border-black/10")}>
                    <span className={cn("text-sm uppercase tracking-widest", isDarkMode ? "text-white/40" : "text-black/40")}>{spec.label}</span>
                    <span className={cn("font-tech text-xs", isDarkMode ? "text-white" : "text-black")}>{spec.value}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-4">
                <button className={cn(
                  "flex-1 py-4 font-tech font-bold text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-2",
                  theme === 'precision' ? "bg-precision-blue text-white" : "bg-power-orange text-black"
                )}>
                  <Download size={16} /> Download CAD Files
                </button>
                <button className={cn("w-16 h-16 border flex items-center justify-center hover:bg-current/5 transition-all", isDarkMode ? "border-white/20 text-white" : "border-black/20 text-black")}>
                  <Maximize2 size={20} />
                </button>
              </div>
            </div>

            <div className={cn("order-1 md:order-2 relative aspect-square border flex items-center justify-center overflow-hidden", isDarkMode ? "bg-black/40 border-white/5" : "bg-white/40 border-black/5")}>
              <div className="absolute inset-0 bg-grid opacity-20" />
              <div className="w-full h-full p-12">
                <IndustrialPart type="aviation" color={isDarkMode ? (theme === 'precision' ? '#ffffff' : '#FF6321') : (theme === 'precision' ? '#000000' : '#CC4400')} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={cn("py-24 border-t", isDarkMode ? "border-white/10" : "border-black/10")}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-24">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-8">
                <div className={cn(
                  "w-10 h-10 flex items-center justify-center font-display text-2xl border-2",
                  theme === 'precision' ? "border-precision-blue text-precision-blue" : "border-power-orange text-power-orange"
                )}>
                  V
                </div>
                <span className={cn("font-tech font-bold tracking-widest text-xl", isDarkMode ? "text-white" : "text-black")}>JAYA</span>
              </div>
              <p className={cn("max-w-sm mb-8", isDarkMode ? "text-white/40" : "text-black/40")}>
                Leading the transition from traditional manufacturing to high-end industrial digital twins for the global market.
              </p>
              <div className="flex gap-6">
                {['LinkedIn', 'Twitter', 'Instagram'].map(s => (
                  <a key={s} href="#" className={cn("text-xs font-bold uppercase tracking-widest hover:text-precision-blue transition-colors", isDarkMode ? "text-white" : "text-black")}>{s}</a>
                ))}
              </div>
            </div>
            <div>
              <h4 className={cn("font-tech text-xs uppercase tracking-widest mb-8", isDarkMode ? "text-white/30" : "text-black/30")}>Navigation</h4>
              <ul className={cn("space-y-4 text-sm font-medium", isDarkMode ? "text-white" : "text-black")}>
                <li><a href="#" className="hover:text-precision-blue transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-precision-blue transition-colors">Our Process</a></li>
                <li><a href="#" className="hover:text-precision-blue transition-colors">Capabilities</a></li>
                <li><a href="#" className="hover:text-precision-blue transition-colors">Case Studies</a></li>
              </ul>
            </div>
            <div>
              <h4 className={cn("font-tech text-xs uppercase tracking-widest mb-8", isDarkMode ? "text-white/30" : "text-black/30")}>Global Offices</h4>
              <ul className={cn("space-y-4 text-sm font-medium", isDarkMode ? "text-white" : "text-black")}>
                <li className="flex items-center gap-2"><Globe size={14} className="text-precision-blue" /> Stuttgart, DE</li>
                <li className="flex items-center gap-2"><Globe size={14} className="text-precision-blue" /> Houston, USA</li>
                <li className="flex items-center gap-2"><Globe size={14} className="text-precision-blue" /> Melbourne, AU</li>
              </ul>
            </div>
          </div>
          <div className={cn("flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t text-[10px] font-mono uppercase tracking-[0.3em]", isDarkMode ? "border-white/5 text-white/30" : "border-black/5 text-black/30")}>
            <div>© 2026 V-JAYA INDUSTRIES. ALL RIGHTS RESERVED.</div>
            <div className="flex gap-8">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">ISO Compliance</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
