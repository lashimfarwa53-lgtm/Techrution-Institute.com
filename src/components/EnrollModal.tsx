import React, { useState } from 'react';
import { X, CheckCircle2, GraduationCap, PhoneCall, Sparkles } from 'lucide-react';
import { COURSES_DATA } from '../data/coursesData';
import { EnrollmentFormData } from '../types';

interface EnrollModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCourseId?: string;
}

export const EnrollModal: React.FC<EnrollModalProps> = ({
  isOpen,
  onClose,
  initialCourseId,
}) => {
  const [formData, setFormData] = useState<EnrollmentFormData>({
    name: '',
    phone: '',
    email: '',
    courseId: initialCourseId || 'ai-automation-mastery',
    mode: 'campus',
    city: '',
    notes: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    onClose();
  };

  const selectedCourse = COURSES_DATA.find((c) => c.id === formData.courseId) || COURSES_DATA[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white border border-[#E5E7EB] rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative text-[#101018] max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#F8F8F8] flex items-center justify-center text-[#6B7280] hover:text-[#101018] hover:bg-[#0088F8]/10 transition-colors cursor-pointer border border-[#E5E7EB]"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {!isSubmitted ? (
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#0088F8]/10 border border-[#0088F8]/30 flex items-center justify-center text-[#0088F8]">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#101018] font-['Sora']">
                  Admissions Application
                </h3>
                <p className="text-xs text-[#0088F8] font-mono font-semibold">
                  TECHRUTION INSTITUTE
                </p>
              </div>
            </div>

            <p className="text-xs text-[#6B7280] mb-6">
              Reserve your seat for the upcoming cohort. Our counselor will contact you within 2 business hours.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-xs font-mono font-semibold uppercase text-[#101018] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ali Ahmed"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#F8F8F8] border border-[#E5E7EB] rounded-xl px-4 py-2.5 text-sm text-[#101018] focus:outline-none focus:border-[#0088F8] transition-colors"
                />
              </div>

              {/* Phone / WhatsApp */}
              <div>
                <label className="block text-xs font-mono font-semibold uppercase text-[#101018] mb-1">
                  Phone / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +92 313 6024723"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-[#F8F8F8] border border-[#E5E7EB] rounded-xl px-4 py-2.5 text-sm text-[#101018] focus:outline-none focus:border-[#0088F8] transition-colors"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-mono font-semibold uppercase text-[#101018] mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="e.g. ali@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#F8F8F8] border border-[#E5E7EB] rounded-xl px-4 py-2.5 text-sm text-[#101018] focus:outline-none focus:border-[#0088F8] transition-colors"
                />
              </div>

              {/* Select Course */}
              <div>
                <label className="block text-xs font-mono font-semibold uppercase text-[#101018] mb-1">
                  Select Program *
                </label>
                <select
                  value={formData.courseId}
                  onChange={(e) => setFormData({ ...formData, courseId: e.target.value })}
                  className="w-full bg-[#F8F8F8] border border-[#E5E7EB] rounded-xl px-4 py-2.5 text-sm text-[#101018] focus:outline-none focus:border-[#0088F8] transition-colors cursor-pointer"
                >
                  {COURSES_DATA.map((c) => (
                    <option key={c.id} value={c.id} className="bg-white text-[#101018]">
                      {c.title} ({c.duration})
                    </option>
                  ))}
                </select>
              </div>

              {/* Learning Mode */}
              <div>
                <label className="block text-xs font-mono font-semibold uppercase text-[#101018] mb-1">
                  Learning Mode *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, mode: 'campus' })}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                      formData.mode === 'campus'
                        ? 'bg-[#0088F8]/10 border-[#0088F8] text-[#0088F8]'
                        : 'bg-[#F8F8F8] border-[#E5E7EB] text-[#6B7280] hover:border-[#0088F8]/40'
                    }`}
                  >
                    <span>🏢 On-Campus</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, mode: 'online' })}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                      formData.mode === 'online'
                        ? 'bg-[#0088F8]/10 border-[#0088F8] text-[#0088F8]'
                        : 'bg-[#F8F8F8] border-[#E5E7EB] text-[#6B7280] hover:border-[#0088F8]/40'
                    }`}
                  >
                    <span>💻 Live Online Stream</span>
                  </button>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#0088F8] to-[#0068F0] hover:opacity-90 text-white font-bold py-3.5 rounded-xl text-sm shadow-md shadow-[#0088F8]/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Submit Enrollment Request</span>
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Confirmation State */
          <div className="py-6 text-center space-y-4 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-[#0088F8]/10 border border-[#0088F8]/30 flex items-center justify-center text-[#0088F8] mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <h3 className="text-2xl font-extrabold text-[#101018] font-['Sora']">
              Application Received!
            </h3>

            <p className="text-sm text-[#6B7280] max-w-sm mx-auto leading-relaxed">
              Thank you, <strong className="text-[#0088F8]">{formData.name}</strong>. Your seat request for{' '}
              <strong className="text-[#101018]">{selectedCourse.title}</strong> has been registered.
            </p>

            <div className="bg-[#F8F8F8] border border-[#E5E7EB] p-4 rounded-xl text-xs text-[#6B7280] text-left space-y-1.5">
              <div><strong>Mode:</strong> {formData.mode === 'campus' ? 'On-Campus TI' : 'Live Online Stream'}</div>
              <div><strong>Contact:</strong> {formData.phone}</div>
              <div><strong>Status:</strong> Provisional Admission Open</div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={`https://wa.me/923136024723?text=Hi%20TI%20Admissions%2C%20I%20have%20submitted%20my%20form%20for%20${encodeURIComponent(selectedCourse.title)}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-gradient-to-r from-[#0088F8] to-[#0068F0] hover:opacity-90 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Confirm on WhatsApp</span>
              </a>

              <button
                onClick={handleReset}
                className="flex-1 bg-[#F8F8F8] hover:bg-[#0088F8]/10 text-[#101018] border border-[#E5E7EB] py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
