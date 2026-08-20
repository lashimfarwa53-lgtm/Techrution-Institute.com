import React from 'react';
import { MessageCircle } from 'lucide-react';

export const WhatsAppButton: React.FC = () => {
  return (
    <aside aria-label="WhatsApp Contact Support" className="fixed bottom-6 right-6 z-40">
      <a
        href="https://wa.me/923136024723?text=Hi%20Techrution%20Institute%2C%20I%20want%20to%20know%20more%20about%20your%20courses."
        target="_blank"
        rel="noreferrer"
        className="relative group flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full shadow-2xl shadow-emerald-950/40 transition-all duration-300 hover:scale-110 active:scale-95 border-2 border-white/40"
        aria-label="Chat with Admissions Counselor on WhatsApp"
      >
        {/* Radar wave ping */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-40 animate-ping pointer-events-none" />

        {/* WhatsApp Icon */}
        <MessageCircle className="w-7 h-7 fill-white text-white relative z-10" />

        {/* Tooltip on hover */}
        <span className="absolute right-16 px-3 py-1.5 rounded-xl bg-[#082D28] border border-[#087A6D] text-white text-xs font-semibold whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity shadow-lg">
          Chat with Admissions
        </span>
      </a>
    </aside>
  );
};
