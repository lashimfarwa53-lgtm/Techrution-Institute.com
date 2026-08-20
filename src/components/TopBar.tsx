import React, { useState, useEffect } from 'react';
import { Mail, Phone, Facebook, Instagram, Youtube } from 'lucide-react';
import { TICKER_ITEMS } from '../data/coursesData';

export const TopBar: React.FC = () => {
  const [tickerIndex, setTickerIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % TICKER_ITEMS.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-[#101018] border-b border-[#282830] text-white text-xs sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-4">
        {/* Left Contact Info */}
        <div className="flex items-center gap-4 sm:gap-6 flex-shrink-0 text-white/90">
          <a
            href="mailto:jonibaba868@gmail.com"
            className="flex items-center gap-1.5 hover:text-[#0088F8] transition-colors"
            title="Email us"
          >
            <Mail className="w-3.5 h-3.5 text-[#0088F8]" />
            <span className="hidden sm:inline font-medium text-slate-200">jonibaba868@gmail.com</span>
          </a>
          <a
            href="https://wa.me/923136024723"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 hover:text-[#0088F8] transition-colors"
            title="Call / WhatsApp"
          >
            <Phone className="w-3.5 h-3.5 text-[#0088F8]" />
            <span className="font-medium text-slate-200">+923136024723</span>
          </a>
        </div>

        {/* Center Animated Ticker */}
        <div className="hidden md:flex items-center justify-center flex-1 max-w-lg mx-auto overflow-hidden">
          <div className="flex items-center gap-2 text-white font-medium tracking-wide">
            <span className="text-[#0098F8] text-sm">✦</span>
            <span
              key={tickerIndex}
              className="animate-in fade-in slide-in-from-bottom-1 duration-500 text-xs font-semibold text-slate-200 tracking-wide"
            >
              {TICKER_ITEMS[tickerIndex]}
            </span>
          </div>
        </div>

        {/* Right Socials */}
        <div className="flex items-center gap-2.5 flex-shrink-0">
          <a
            href="https://www.facebook.com/share/19LAvovvGF/?mibextid=wwXIfr"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="w-6 h-6 rounded flex items-center justify-center text-slate-300 hover:text-[#0088F8] transition-all"
          >
            <Facebook className="w-4 h-4" />
          </a>
          <a
            href="https://www.instagram.com/techrution_institute_01?igsh=MWwwazk0dmxyeWc1Mg%3D%3D&igsi=MWwwazk0dmxyeWc1Mg%3D%3D&utm_source=qr"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="w-6 h-6 rounded flex items-center justify-center text-slate-300 hover:text-[#0088F8] transition-all"
          >
            <Instagram className="w-4 h-4" />
          </a>
          <a
            href="https://www.youtube.com/@TechrutionInstituteofTechnolog"
            target="_blank"
            rel="noreferrer"
            aria-label="YouTube"
            className="w-6 h-6 rounded flex items-center justify-center text-slate-300 hover:text-[#0088F8] transition-all"
          >
            <Youtube className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
