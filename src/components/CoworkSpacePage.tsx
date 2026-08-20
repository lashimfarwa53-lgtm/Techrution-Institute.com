import React, { useState } from 'react';
import {
  Wifi,
  Coffee,
  Clock,
  Printer,
  ShieldCheck,
  Monitor,
  ArrowRight,
  Check,
  MessageCircle,
  MapPin,
  X,
  Maximize2,
  Calendar,
  Sparkles
} from 'lucide-react';
import { EditableImage } from './EditableMedia';

interface CoworkSpacePageProps {
  onOpenBookingModal?: () => void;
}

export const CoworkSpacePage: React.FC<CoworkSpacePageProps> = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [bookingPlan, setBookingPlan] = useState<string | null>(null);

  // Gallery Photos
  const GALLERY_PHOTOS = [
    {
      id: 1,
      title: 'Open Collaboration Bay',
      src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 2,
      title: 'Executive Focus Cabins',
      src: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 3,
      title: 'Private Discussion Suite',
      src: 'https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 4,
      title: 'Artisan Cafe Lounge',
      src: 'https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 5,
      title: 'Conference & Presentation Hub',
      src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 6,
      title: 'High-Performance Workstations',
      src: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 7,
      title: 'Founder Studio & Brainstorming',
      src: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 8,
      title: 'Reception & Welcome Lounge',
      src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    },
  ];

  // Amenities
  const AMENITIES = [
    {
      icon: Wifi,
      title: 'Fiber Internet',
      desc: 'High-speed 500Mbps symmetrical connection.',
    },
    {
      icon: Coffee,
      title: 'Premium Cafe',
      desc: 'Unlimited artisan coffee and organic teas.',
    },
    {
      icon: Clock,
      title: '24/7 Access',
      desc: 'Secure biometrical access for all members.',
    },
    {
      icon: Printer,
      title: 'Business Center',
      desc: 'Enterprise printing and scanning facilities.',
    },
    {
      icon: ShieldCheck,
      title: 'Elite Security',
      desc: 'CCTV and on-site security personnel.',
    },
    {
      icon: Monitor,
      title: 'Smart Desks',
      desc: 'Ergonomic furniture with power integration.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F8F8] text-[#101018] font-sans selection:bg-[#0088F8] selection:text-white">
      {/* 1. Hero Section */}
      <section className="bg-[#101018] text-white py-16 sm:py-24 relative overflow-hidden">
        {/* Background glow and image */}
        <div className="absolute inset-0 opacity-20 mix-blend-overlay">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=80"
            alt="Coworking Space"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute top-1/2 right-10 -translate-y-1/2 w-96 h-96 bg-[#0088F8]/20 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0088F8]/10 border border-[#0088F8]/30 text-[#0098F8] text-xs font-mono font-bold uppercase tracking-wider">
                <span>✦ THE PREMIER WORK ECOSYSTEM</span>
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white font-['Sora'] tracking-tight leading-[1.1]">
                Designed <br />
                For The Next <br />
                <span className="text-[#0088F8]">1% Architects.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                More than a workspace. A high-performance sanctuary for founders, freelancers, and elite teams.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <a
                  href="https://wa.me/923136024723?text=Hi%20Techrution%20Institute%2C%20I%20want%20to%20inquire%20about%20Cowork%20Space%20seats%20and%20private%20studios"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-gradient-to-r from-[#0088F8] to-[#0068F0] hover:opacity-90 text-white font-bold px-8 py-4 rounded-xl text-base inline-flex items-center gap-3 transition-all duration-200 shadow-xl shadow-[#0088F8]/20 cursor-pointer"
                >
                  <span>Inquire Now</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <div className="flex items-center gap-2 text-xs font-mono text-slate-300 bg-[#282830] px-4 py-3 rounded-xl border border-[#0088F8]/30">
                  <MapPin className="w-4 h-4 text-[#0088F8] shrink-0" />
                  <span>Multan, PK • TI DIGITAL ACADEMY</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Engineered For Power (Built for Focus) */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Description */}
            <div className="lg:col-span-5 space-y-5">
              <div className="text-xs font-mono font-bold text-[#6B7280] uppercase tracking-widest">
                BUILT FOR FOCUS
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#101018] font-['Sora'] tracking-tight leading-tight">
                Engineered <br />
                <span className="text-[#0088F8]">For Power.</span>
              </h2>

              <p className="text-sm sm:text-base text-[#6B7280] leading-relaxed">
                We&apos;ve discarded the fluff. Every square inch of our sanctuary is optimized for deep work, rapid pivots, and creative breakthroughs.
              </p>
            </div>

            {/* Right Grid of 6 Amenities */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {AMENITIES.map((amenity, idx) => {
                const IconComponent = amenity.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-[#F8F8F8] border border-[#E5E7EB] hover:border-[#0088F8] hover:shadow-md transition-all space-y-3 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#0088F8]/10 text-[#0088F8] flex items-center justify-center group-hover:bg-[#0088F8] group-hover:text-white transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base text-[#101018] font-['Sora']">
                        {amenity.title}
                      </h3>
                      <p className="text-xs text-[#6B7280] mt-1 leading-relaxed">
                        {amenity.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. The Sanctuary Gallery */}
      <section className="py-16 sm:py-24 bg-[#F8F8F8] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#101018] font-['Sora']">
                The <span className="text-[#0088F8]">Sanctuary</span>
              </h2>
              <p className="mt-1 text-xs font-mono font-bold text-[#6B7280] uppercase tracking-wider">
                ARCHITECTURE OF A HIGH-PERFORMANCE ENVIRONMENT
              </p>
            </div>

            <a
              href="https://wa.me/923136024723?text=Hi%20Techrution%20Institute%2C%20I%20would%20like%20to%20visit%20the%20coworking%20space"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#0088F8] hover:text-[#101018] uppercase transition-colors"
            >
              <span>VISIT US TODAY</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* 8 Gallery Photos */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {GALLERY_PHOTOS.map((photo) => (
              <div
                key={photo.id}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-200 border border-[#E5E7EB] group shadow-xs hover:shadow-xl transition-all"
              >
                <EditableImage
                  id={`cowork_gallery_${photo.id}`}
                  defaultSrc={photo.src}
                  alt={photo.title}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  onClick={() => setSelectedPhoto(photo.src)}
                  className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3.5 cursor-pointer"
                >
                  <div className="text-white text-xs font-medium flex items-center justify-between w-full">
                    <span className="line-clamp-1">{photo.title}</span>
                    <Maximize2 className="w-3.5 h-3.5 shrink-0 ml-1 opacity-80" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Flexible Ecosystems (Pricing Plans) */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#101018] font-['Sora'] tracking-tight">
              Flexible <span className="text-[#0088F8]">Ecosystems</span>
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-[#6B7280] leading-relaxed">
              Scale your space as you scale your impact. Choose the tier that matches your current velocity.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
            {/* Plan 1: Flex Day */}
            <div className="bg-[#F8F8F8] border border-[#E5E7EB] rounded-3xl p-8 flex flex-col justify-between hover:border-[#0088F8] hover:shadow-xl transition-all">
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-[#101018] font-['Sora']">
                    Flex Day
                  </h3>
                  <p className="text-xs text-[#6B7280] mt-1">
                    Perfect for digital nomads and explorers.
                  </p>
                </div>

                <div className="pt-2">
                  <span className="text-xs font-mono text-[#6B7280] font-bold">PKR</span>
                  <div className="text-4xl font-extrabold text-[#101018] font-['Sora'] mt-1">
                    1,500
                  </div>
                  <span className="text-xs font-mono text-[#6B7280]">/ DAY</span>
                </div>

                <div className="border-t border-[#E5E7EB] pt-6 space-y-3">
                  {[
                    'Open Desk Access',
                    'High-speed Internet',
                    'Unlimited Coffee',
                    'Valid for 1 Day',
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#101018]">
                      <Check className="w-4 h-4 text-[#0088F8] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href="https://wa.me/923136024723?text=Hi%20Techrution%20Institute%2C%20I%20want%20to%20reserve%20a%20Flex%20Day%20Pass"
                target="_blank"
                rel="noreferrer"
                className="mt-8 w-full block text-center py-3.5 rounded-xl border border-[#0088F8] text-[#0088F8] hover:bg-[#0088F8] hover:text-white text-xs font-bold font-mono uppercase tracking-wider transition-all cursor-pointer"
              >
                Reserve Your Spot
              </a>
            </div>

            {/* Plan 2: Dedicated Desk (Most Popular) */}
            <div className="bg-[#0088F8]/5 border-2 border-[#0088F8] rounded-3xl p-8 flex flex-col justify-between shadow-lg relative">
              <div className="absolute -top-3.5 right-8 bg-[#0088F8] text-white px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider">
                MOST POPULAR
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-[#101018] font-['Sora']">
                    Dedicated Desk
                  </h3>
                  <p className="text-xs text-[#6B7280] mt-1">
                    Your personal spot in a creative habitat.
                  </p>
                </div>

                <div className="pt-2">
                  <span className="text-xs font-mono text-[#6B7280] font-bold">PKR</span>
                  <div className="text-4xl font-extrabold text-[#0088F8] font-['Sora'] mt-1">
                    15,000
                  </div>
                  <span className="text-xs font-mono text-[#6B7280]">/ MONTH</span>
                </div>

                <div className="border-t border-[#0088F8]/20 pt-6 space-y-3">
                  {[
                    'Fixed Storage',
                    'Mailing Address',
                    'Meeting Room Access',
                    'Community Perks',
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#101018]">
                      <Check className="w-4 h-4 text-[#0088F8] shrink-0 stroke-[3]" />
                      <span className="font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href="https://wa.me/923136024723?text=Hi%20Techrution%20Institute%2C%20I%20want%20to%20reserve%20a%20Dedicated%20Desk"
                target="_blank"
                rel="noreferrer"
                className="mt-8 w-full block text-center py-3.5 rounded-xl bg-gradient-to-r from-[#0088F8] to-[#0068F0] hover:opacity-90 text-white text-xs font-bold font-mono uppercase tracking-wider transition-all shadow-md shadow-[#0088F8]/20 cursor-pointer"
              >
                Reserve Your Spot
              </a>
            </div>

            {/* Plan 3: Private Studio */}
            <div className="bg-[#F8F8F8] border border-[#E5E7EB] rounded-3xl p-8 flex flex-col justify-between hover:border-[#0088F8] hover:shadow-xl transition-all">
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-[#101018] font-['Sora']">
                    Private Studio
                  </h3>
                  <p className="text-xs text-[#6B7280] mt-1">
                    Secure suites for growing teams.
                  </p>
                </div>

                <div className="pt-2">
                  <span className="text-xs font-mono text-[#6B7280] font-bold">PKR</span>
                  <div className="text-4xl font-extrabold text-[#101018] font-['Sora'] mt-1">
                    45,000
                  </div>
                  <span className="text-xs font-mono text-[#6B7280]">/ MONTH</span>
                </div>

                <div className="border-t border-[#E5E7EB] pt-6 space-y-3">
                  {[
                    '2-6 Person Setup',
                    'Full Soundproofing',
                    '24/7 Priority Access',
                    'Brand Identity Space',
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#101018]">
                      <Check className="w-4 h-4 text-[#0088F8] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href="https://wa.me/923136024723?text=Hi%20Techrution%20Institute%2C%20I%20want%20to%20reserve%20a%20Private%20Studio"
                target="_blank"
                rel="noreferrer"
                className="mt-8 w-full block text-center py-3.5 rounded-xl border border-[#0088F8] text-[#0088F8] hover:bg-[#0088F8] hover:text-white text-xs font-bold font-mono uppercase tracking-wider transition-all cursor-pointer"
              >
                Reserve Your Spot
              </a>
            </div>
          </div>

          {/* Custom Setup Banner */}
          <div className="mt-14 max-w-4xl mx-auto bg-[#101018] text-white rounded-3xl p-8 text-center border border-[#282830] space-y-4">
            <h3 className="text-2xl font-bold font-['Sora']">
              Need a Custom Setup?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Special discounts for teams of 10+ and non-profits.
            </p>
            <a
              href="https://wa.me/923136024723?text=Hi%20Techrution%20Institute%2C%20we%20need%20a%20custom%20coworking%20setup%20for%20our%20team"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#0088F8] to-[#0068F0] hover:opacity-90 text-white text-xs font-mono font-bold px-6 py-3 rounded-xl transition-all cursor-pointer uppercase tracking-wider shadow-md shadow-[#0088F8]/20"
            >
              <span>CONTACT FOR GROUP RATES</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 5. Start Your Legacy CTA */}
      <section className="py-20 sm:py-28 bg-[#101018] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 mix-blend-overlay">
          <img
            src="https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=1800&q=80"
            alt="Office vibe"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <h2 className="text-4xl sm:text-6xl font-extrabold font-['Sora'] tracking-tight">
            Start Your <br />
            <span className="text-[#0088F8]">Legacy.</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 max-w-lg mx-auto leading-relaxed">
            Stop searching for the right vibe. We built it. Visit Multan&apos;s only executive coworking sanctuary today.
          </p>

          <div className="pt-2">
            <a
              href="https://wa.me/923136024723?text=Hi%20Techrution%20Institute%2C%20I%20would%20like%20to%20book%20a%20private%20tour%20of%20your%20coworking%20space"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 bg-white text-[#101018] hover:bg-[#0088F8] hover:text-white font-bold px-8 py-4 rounded-full text-base transition-all duration-200 shadow-xl cursor-pointer"
            >
              <span>Book Private Tour</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="pt-10 border-t border-[#282830] flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-slate-400 gap-2">
            <span>TI COWORKING SANCTUARY — SINCE 2023</span>
            <span>FOCUSED • ELITE • SCALABLE</span>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 cursor-pointer"
        >
          <div className="relative max-w-4xl w-full max-h-[90vh] rounded-2xl overflow-hidden bg-black flex items-center justify-center">
            <img
              src={selectedPhoto}
              alt="Expanded view"
              className="max-h-[85vh] w-auto object-contain"
            />
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
