import React, { useState } from 'react';
import {
  BookOpen,
  Cpu,
  Star,
  Globe,
  ExternalLink,
  Building2,
  Send,
  Menu,
  X
} from 'lucide-react';
import { EditableImage } from './EditableMedia';

interface NavbarProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  onOpenEnroll: (courseId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  onOpenEnroll,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (tab: string) => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-white border-b border-[#E5E7EB] sticky top-10 z-40 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <div
            onClick={() => handleNavClick('courses')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                handleNavClick('courses');
              }
            }}
            className="flex items-center gap-3 text-left group focus:outline-none cursor-pointer"
            aria-label="Techrution Institute Homepage"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0088F8] to-[#0070F8] p-0.5 shadow-sm flex items-center justify-center group-hover:scale-105 transition-transform overflow-hidden relative">
              <EditableImage
                id="techrution_brand_logo_main"
                defaultSrc=""
                alt="Techrution Institute Logo"
                containerClassName="w-full h-full"
                className="w-full h-full object-cover rounded-[10px]"
                fallbackContent={
                  <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center font-bold text-[#0088F8] font-mono text-xl tracking-wider border border-[#E5E7EB]">
                    TI
                  </div>
                }
              />
            </div>
            <div>
              <div className="font-extrabold text-lg sm:text-xl text-[#101018] tracking-tight leading-tight flex items-center gap-1.5 font-['Sora']">
                TECHRUTION INSTITUTE
              </div>
              <div className="text-[11px] text-[#0088F8] font-semibold tracking-wider uppercase font-mono">
                OF TECHNOLOGY
              </div>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            <button
              onClick={() => handleNavClick('courses')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                activeTab === 'courses'
                  ? 'text-[#0088F8] bg-[#0088F8]/10 font-semibold'
                  : 'text-[#6B7280] hover:text-[#101018] hover:bg-[#F8F8F8]'
              }`}
            >
              <BookOpen className="w-4 h-4 text-[#0088F8]" />
              <span>Courses</span>
            </button>

            <button
              onClick={() => handleNavClick('ai-university')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                activeTab === 'ai-university'
                  ? 'text-[#0088F8] bg-[#0088F8]/10 font-semibold'
                  : 'text-[#6B7280] hover:text-[#101018] hover:bg-[#F8F8F8]'
              }`}
            >
              <Cpu className="w-4 h-4 text-[#0088F8]" />
              <span>AI University</span>
            </button>

            <button
              onClick={() => handleNavClick('ai-kids')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                activeTab === 'ai-kids'
                  ? 'text-[#0088F8] bg-[#0088F8]/10 font-semibold'
                  : 'text-[#6B7280] hover:text-[#101018] hover:bg-[#F8F8F8]'
              }`}
            >
              <Star className="w-4 h-4 text-[#0088F8]" />
              <span>AI Kids</span>
            </button>

            <button
              onClick={() => handleNavClick('services')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                activeTab === 'services'
                  ? 'text-[#0088F8] bg-[#0088F8]/10 font-semibold'
                  : 'text-[#6B7280] hover:text-[#101018] hover:bg-[#F8F8F8]'
              }`}
            >
              <Globe className="w-4 h-4 text-[#0088F8]" />
              <span>Services</span>
              <ExternalLink className="w-3 h-3 text-[#6B7280]" />
            </button>

            <button
              onClick={() => handleNavClick('cowork-space')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                activeTab === 'cowork-space'
                  ? 'text-[#0088F8] bg-[#0088F8]/10 font-semibold'
                  : 'text-[#6B7280] hover:text-[#101018] hover:bg-[#F8F8F8]'
              }`}
            >
              <Building2 className="w-4 h-4 text-[#0088F8]" />
              <span>Cowork Space</span>
            </button>
          </nav>

          {/* Right CTA Button */}
          <div className="hidden lg:flex items-center">
            <button
              onClick={() => onOpenEnroll()}
              className="bg-gradient-to-r from-[#0088F8] to-[#0068F0] hover:from-[#0070F8] hover:to-[#0055D0] text-white text-sm font-semibold px-6 py-2.5 rounded-xl shadow-md shadow-[#0088F8]/25 transition-all duration-200 flex items-center gap-2 cursor-pointer active:scale-95"
            >
              <Send className="w-3.5 h-3.5 rotate-45" />
              <span>Enroll Now</span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => onOpenEnroll()}
              className="bg-gradient-to-r from-[#0088F8] to-[#0068F0] text-white text-xs font-semibold px-4 py-2 rounded-lg"
            >
              Enroll
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-[#F8F8F8] text-[#101018] hover:bg-[#0088F8]/10 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#E5E7EB] px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top-2 duration-200">
          <button
            onClick={() => handleNavClick('courses')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold ${
              activeTab === 'courses' ? 'bg-[#0088F8]/10 text-[#0088F8]' : 'text-[#6B7280]'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Courses</span>
          </button>

          <button
            onClick={() => handleNavClick('ai-university')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold ${
              activeTab === 'ai-university' ? 'bg-[#0088F8]/10 text-[#0088F8]' : 'text-[#6B7280]'
            }`}
          >
            <Cpu className="w-4 h-4" />
            <span>AI University</span>
          </button>

          <button
            onClick={() => handleNavClick('ai-kids')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold ${
              activeTab === 'ai-kids' ? 'bg-[#0088F8]/10 text-[#0088F8]' : 'text-[#6B7280]'
            }`}
          >
            <Star className="w-4 h-4" />
            <span>AI Kids</span>
          </button>

          <button
            onClick={() => handleNavClick('services')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold ${
              activeTab === 'services' ? 'bg-[#0088F8]/10 text-[#0088F8]' : 'text-[#6B7280]'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>Services</span>
            <ExternalLink className="w-3.5 h-3.5 ml-auto text-[#6B7280]" />
          </button>

          <button
            onClick={() => handleNavClick('cowork-space')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold ${
              activeTab === 'cowork-space' ? 'bg-[#0088F8]/10 text-[#0088F8]' : 'text-[#6B7280]'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>Cowork Space</span>
          </button>
        </div>
      )}
    </header>
  );
};
