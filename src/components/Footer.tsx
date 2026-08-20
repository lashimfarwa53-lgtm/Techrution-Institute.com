import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube, Sparkles } from 'lucide-react';
import { EditableImage } from './EditableMedia';

interface FooterProps {
  onSelectTab: (tab: string) => void;
  onOpenEnroll: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab, onOpenEnroll }) => {
  return (
    <footer className="bg-[#101018] text-white border-t border-[#282830]">
      {/* Top Banner CTA inside Footer */}
      <div className="border-b border-[#282830] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-[#101018] to-[#282830] border border-[#0088F8]/40 rounded-3xl p-8 sm:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
            <div className="space-y-2 max-w-xl text-center md:text-left">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#0098F8] uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>START YOUR DIGITAL JOURNEY TODAY</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-['Sora']">
                Ready to Upgrade Your Tech Skills?
              </h3>
              <p className="text-sm text-slate-300">
                Enroll now in our upcoming live cohorts. Limited seats available with dedicated mentor support.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 flex-shrink-0">
              <button
                onClick={onOpenEnroll}
                className="w-full sm:w-auto bg-gradient-to-r from-[#0088F8] to-[#0068F0] hover:opacity-90 text-white font-bold px-8 py-3.5 rounded-xl text-sm shadow-lg shadow-[#0088F8]/25 transition-all cursor-pointer"
              >
                Enroll Today
              </button>
              <a
                href="https://wa.me/923136024723?text=Hi%20Techrution%20Institute%2C%20I%20want%20to%20know%20more%20about%20upcoming%20batches."
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto bg-[#282830] hover:bg-[#101018] text-white border border-[#0088F8]/40 font-semibold px-6 py-3.5 rounded-xl text-sm transition-colors text-center"
              >
                Contact Admissions
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0098F8] to-[#0070F8] p-0.5 shadow-sm flex items-center justify-center overflow-hidden relative">
                <EditableImage
                  id="techrution_brand_logo_main"
                  defaultSrc=""
                  alt="Techrution Institute Logo"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover rounded-[10px]"
                  fallbackContent={
                    <div className="w-full h-full bg-[#101018] rounded-[10px] flex items-center justify-center font-bold text-[#0088F8] font-mono text-xl tracking-wider">
                      TI
                    </div>
                  }
                />
              </div>
              <div>
                <div className="font-extrabold text-xl text-white tracking-tight leading-tight font-['Sora']">
                  TECHRUTION INSTITUTE
                </div>
                <div className="text-[11px] text-[#0098F8] font-semibold tracking-wider uppercase font-mono">
                  OF TECHNOLOGY
                </div>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Empowering students and professionals with high-income digital and AI engineering skills for global careers.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.facebook.com/share/19LAvovvGF/?mibextid=wwXIfr"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-[#282830] border border-[#282830] flex items-center justify-center text-slate-300 hover:text-[#0088F8] hover:border-[#0088F8] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/techrution_institute_01?igsh=MWwwazk0dmxyeWc1Mg%3D%3D&igsi=MWwwazk0dmxyeWc1Mg%3D%3D&utm_source=qr"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-[#282830] border border-[#282830] flex items-center justify-center text-slate-300 hover:text-[#0088F8] hover:border-[#0088F8] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.youtube.com/@TechrutionInstituteofTechnolog"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-[#282830] border border-[#282830] flex items-center justify-center text-slate-300 hover:text-[#0088F8] hover:border-[#0088F8] transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold text-[#0098F8] uppercase tracking-wider">
              PROGRAMS
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <button
                  onClick={() => onSelectTab('courses')}
                  className="hover:text-[#0088F8] transition-colors cursor-pointer"
                >
                  AI &amp; Automation Mastery
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('courses')}
                  className="hover:text-[#0088F8] transition-colors cursor-pointer"
                >
                  Full Stack Web Dev
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('courses')}
                  className="hover:text-[#0088F8] transition-colors cursor-pointer"
                >
                  Shopify &amp; Dropshipping
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('courses')}
                  className="hover:text-[#0088F8] transition-colors cursor-pointer"
                >
                  Cyber Security &amp; Python
                </button>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold text-[#0098F8] uppercase tracking-wider">
              ACADEMY
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <button
                  onClick={() => onSelectTab('ai-university')}
                  className="hover:text-[#0088F8] transition-colors cursor-pointer"
                >
                  AI University
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('ai-kids')}
                  className="hover:text-[#0088F8] transition-colors cursor-pointer"
                >
                  AI Kids Coding Camp
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('services')}
                  className="hover:text-[#0088F8] transition-colors cursor-pointer"
                >
                  Digital Agency Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('cowork-space')}
                  className="hover:text-[#0088F8] transition-colors cursor-pointer"
                >
                  Coworking Tech Campus
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold text-[#0098F8] uppercase tracking-wider">
              CAMPUS CONTACT
            </h4>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0088F8] flex-shrink-0 mt-0.5" />
                <span>Techrution Institute Headquarters, Pakistan</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#0088F8] flex-shrink-0" />
                <a href="mailto:jonibaba868@gmail.com" className="hover:text-white transition-colors">
                  jonibaba868@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#0088F8] flex-shrink-0" />
                <a
                  href="https://wa.me/923136024723"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  +92 313 6024723
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-6 border-t border-[#282830] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} Techrution Institute (TI). All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-300">Privacy Policy</span>
            <span className="hover:text-slate-300">Terms of Service</span>
            <span className="hover:text-slate-300">Student Portal</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
