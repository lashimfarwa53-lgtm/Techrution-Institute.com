import React, { useState } from 'react';
import {
  ArrowLeft,
  Clock,
  BarChart,
  BookOpen,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Share2,
  Sparkles,
  PhoneCall,
  Check,
  ZoomIn,
  MessageCircle
} from 'lucide-react';
import { Course, Article } from '../types';
import { ARTICLES_DATA } from '../data/coursesData';
import { EditableImage } from './EditableMedia';

interface CourseDetailPageProps {
  course: Course;
  onBack: () => void;
  onOpenEnroll: (courseId?: string) => void;
  onOpenImageModal: (imgSrc: string) => void;
  onSelectArticle: (article: Article) => void;
}

export const CourseDetailPage: React.FC<CourseDetailPageProps> = ({
  course,
  onBack,
  onOpenEnroll,
  onOpenImageModal,
  onSelectArticle,
}) => {
  const [openModuleId, setOpenModuleId] = useState<string>('mod-1');

  const toggleModule = (id: string) => {
    setOpenModuleId((prev) => (prev === id ? '' : id));
  };

  return (
    <div className="min-h-screen bg-[#F8F8F8] text-[#101018] pb-24">
      {/* Course Detail Hero Header */}
      <section className="bg-[#101018] text-white pt-10 pb-14 border-b border-[#282830] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0088F8]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb / Back button */}
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#0098F8] hover:text-white transition-colors mb-6 cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>ALL PROGRAMS</span>
          </button>

          <div className="space-y-4 max-w-3xl">
            {/* Category Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0088F8]/20 border border-[#0088F8]/40 text-[#0098F8] text-xs font-mono font-bold uppercase tracking-wider">
              <span>{course.categoryLabel}</span>
            </div>

            {/* Course Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-['Sora'] tracking-tight">
              {course.title}
            </h1>

            {/* Short Tagline */}
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {course.shortDesc}
            </p>
          </div>

          {/* Quick Stats Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-8 pt-6 border-t border-[#282830]">
            <div className="bg-[#181822] border border-[#282830] p-4 rounded-xl flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#0088F8] flex-shrink-0" />
              <div>
                <div className="text-[10px] font-mono text-slate-300 uppercase">DURATION</div>
                <div className="text-sm font-bold text-white mt-0.5 truncate">
                  {course.duration}
                </div>
              </div>
            </div>

            <div className="bg-[#181822] border border-[#282830] p-4 rounded-xl flex items-center gap-3">
              <BarChart className="w-5 h-5 text-[#0088F8] flex-shrink-0" />
              <div>
                <div className="text-[10px] font-mono text-slate-300 uppercase">LEVEL</div>
                <div className="text-sm font-bold text-white mt-0.5 truncate">
                  {course.level}
                </div>
              </div>
            </div>

            <div className="bg-[#181822] border border-[#282830] p-4 rounded-xl flex items-center gap-3">
              <BookOpen className="w-5 h-5 text-[#0088F8] flex-shrink-0" />
              <div>
                <div className="text-[10px] font-mono text-slate-300 uppercase">LECTURES</div>
                <div className="text-sm font-bold text-white mt-0.5 truncate">
                  {course.lectures}
                </div>
              </div>
            </div>

            <div className="bg-[#181822] border border-[#282830] p-4 rounded-xl flex items-center gap-3">
              <Award className="w-5 h-5 text-[#0088F8] flex-shrink-0" />
              <div>
                <div className="text-[10px] font-mono text-slate-300 uppercase">CERTIFICATE</div>
                <div className="text-sm font-bold text-white mt-0.5 truncate">
                  {course.certificate}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left Column (Program Overview & Syllabus) */}
            <div className="lg:col-span-8 space-y-12">
              {/* Program Overview */}
              <div className="bg-white border border-[#E5E7EB] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101018] font-['Sora'] flex items-center gap-3 border-b border-[#E5E7EB] pb-4">
                  <span>Program Overview</span>
                </h2>

                <div>
                  <h3 className="text-lg font-bold text-[#0088F8] mb-2">Course Overview:</h3>
                  <p className="text-[#6B7280] text-sm sm:text-base leading-relaxed">
                    {course.fullOverview}
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-[#0088F8] mb-3">Course Description:</h3>
                  <p className="text-[#6B7280] text-sm sm:text-base mb-3">Throughout this course, you will:</p>
                  <ul className="space-y-3 pl-2">
                    {course.descriptionBulletPoints.map((point, index) => (
                      <li key={index} className="flex items-start gap-3 text-sm sm:text-base text-[#6B7280]">
                        <CheckCircle2 className="w-5 h-5 text-[#0088F8] flex-shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-[#0088F8] text-sm sm:text-base mt-4 font-medium bg-[#0088F8]/10 p-4 rounded-xl border border-[#0088F8]/20">
                    By the end of the course, you will have a strong foundation in this discipline and be ready to integrate these tools into your personal projects or career.
                  </p>
                </div>
              </div>

              {/* Course Syllabus */}
              <div className="bg-white border border-[#E5E7EB] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-4">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101018] font-['Sora'] flex items-center gap-3">
                    <span>Course Syllabus</span>
                  </h2>
                  <span className="px-3 py-1 rounded-full bg-[#0088F8]/10 border border-[#0088F8]/30 text-[#0088F8] text-xs font-mono font-bold">
                    {course.syllabusModules.length} Modules
                  </span>
                </div>

                {/* Infographic Syllabus Banner Graphic */}
                <div className="bg-[#101018] rounded-2xl p-4 sm:p-6 relative overflow-hidden group shadow-lg text-white border border-[#282830]">
                  <div className="border border-[#282830] rounded-xl p-5 sm:p-7 bg-[#181822] space-y-6">
                    {/* Header of infographic */}
                    <div className="text-center pb-4 border-b border-[#282830]">
                      <div className="text-xs font-mono font-bold text-[#0098F8] tracking-widest uppercase">
                        TECHRUTION INSTITUTE
                      </div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-1 uppercase font-['Sora'] tracking-wide">
                        {course.title} FOR ALL
                      </h3>
                    </div>

                    {/* Visual Modules Diagram */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                      <div className="bg-[#101018] border border-[#282830] p-3.5 rounded-lg space-y-1.5">
                        <div className="font-bold text-[#0098F8]">1. Fundamentals</div>
                        <div className="text-slate-300">Core Concepts &amp; Tool Setup</div>
                        <div className="text-slate-400 text-[11px]">Hands-on interactive lab exercises</div>
                      </div>
                      <div className="bg-[#101018] border border-[#282830] p-3.5 rounded-lg space-y-1.5">
                        <div className="font-bold text-[#0098F8]">2. Practical Stack</div>
                        <div className="text-slate-300">Workflows &amp; Architecture</div>
                        <div className="text-slate-400 text-[11px]">Real-world client project simulation</div>
                      </div>
                      <div className="bg-[#101018] border border-[#282830] p-3.5 rounded-lg space-y-1.5">
                        <div className="font-bold text-[#0098F8]">3. Capstone &amp; Scale</div>
                        <div className="text-slate-300">Final Portfolio &amp; Launch</div>
                        <div className="text-slate-400 text-[11px]">Global client acquisition &amp; freelance</div>
                      </div>
                    </div>

                    {/* Internship Banner Strip */}
                    <div className="bg-[#0088F8]/10 border border-[#0088F8]/40 rounded-lg p-3 text-center">
                      <span className="text-xs sm:text-sm font-bold text-[#0098F8] tracking-wide uppercase font-mono">
                        ★ 01 MONTH INTERNSHIP IS A MANDATORY COMPONENT OF THIS COURSE ★
                      </span>
                    </div>

                    {/* Footer Contacts on syllabus */}
                    <div className="flex flex-wrap items-center justify-between text-[11px] text-slate-300 pt-2 border-t border-[#282830]">
                      <span>🌐 jonibaba868@gmail.com</span>
                      <span>📞 +92 313 6024723</span>
                    </div>
                  </div>

                  {/* Click to zoom button */}
                  <div className="mt-4 flex justify-end">
                    <button
                      onClick={() => onOpenImageModal(course.image)}
                      className="inline-flex items-center gap-2 text-xs font-mono text-[#0098F8] hover:text-white transition-colors bg-[#0088F8]/20 hover:bg-[#0088F8] px-3.5 py-1.5 rounded-lg border border-[#0088F8]/30 cursor-pointer"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>Click infographic to expand full syllabus</span>
                    </button>
                  </div>
                </div>

                {/* Interactive Expandable Accordions */}
                <div className="space-y-3 pt-2">
                  {course.syllabusModules.map((mod) => {
                    const isOpen = openModuleId === mod.id;
                    return (
                      <div
                        key={mod.id}
                        className="border border-[#E5E7EB] rounded-2xl overflow-hidden bg-[#F8F8F8] transition-colors"
                      >
                        <button
                          onClick={() => toggleModule(mod.id)}
                          className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-[#0088F8]/10 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-3.5">
                            <span className="w-8 h-8 rounded-lg bg-[#0088F8]/10 text-[#0088F8] text-xs font-mono font-bold flex items-center justify-center border border-[#0088F8]/20">
                              {mod.moduleNumber.replace('MODULE ', 'M')}
                            </span>
                            <div>
                              <div className="text-xs font-mono font-semibold text-[#0088F8]">
                                {mod.moduleNumber}
                              </div>
                              <div className="text-base font-bold text-[#101018] font-['Sora']">
                                {mod.title}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="text-xs text-[#6B7280] font-mono hidden sm:inline">
                              {mod.topicsCount}
                            </span>
                            <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-[#0088F8] border border-[#E5E7EB]">
                              {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            </div>
                          </div>
                        </button>

                        {isOpen && (
                          <div className="px-5 py-4 border-t border-[#E5E7EB] bg-white space-y-3">
                            {mod.topics.map((topic, tIdx) => (
                              <div
                                key={tIdx}
                                className="flex items-start gap-3 p-3 rounded-xl bg-[#F8F8F8] border border-[#E5E7EB]"
                              >
                                <div className="w-5 h-5 rounded-full bg-[#0088F8]/10 text-[#0088F8] flex items-center justify-center text-xs font-mono font-bold flex-shrink-0 mt-0.5">
                                  {tIdx + 1}
                                </div>
                                <div>
                                  <div className="text-sm font-semibold text-[#101018]">
                                    {topic.title}
                                  </div>
                                  <div className="text-xs text-[#6B7280] mt-0.5 leading-relaxed">
                                    {topic.description}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Sticky Sidebar Card */}
            <div className="lg:col-span-4 space-y-6">
              <div className="sticky top-28 space-y-6">
                <div className="bg-white border border-[#E5E7EB] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                  {/* Course Thumbnail Image */}
                  <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#E5E7EB]">
                    <EditableImage
                      id={`course_detail_thumb_${course.id}`}
                      defaultSrc={course.image}
                      alt={course.title}
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Badge */}
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#0088F8]/10 text-[#0088F8] border border-[#0088F8]/30 text-xs font-mono font-bold uppercase">
                      Admissions Open
                    </span>
                    <span className="text-xs font-mono text-[#0088F8] font-bold">
                      Limited Seats
                    </span>
                  </div>

                  <div>
                    <div className="text-xs font-mono text-[#6B7280] uppercase">
                      PROGRAM TUITION
                    </div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-[#101018] font-['Sora'] mt-1">
                      Professional Track
                    </div>
                    <p className="text-xs text-[#6B7280] mt-1">
                      Includes certification, LMS portal, lab projects &amp; mentor access.
                    </p>
                  </div>

                  {/* Action CTAs */}
                  <div className="space-y-3 pt-2">
                    <button
                      onClick={() => onOpenEnroll(course.id)}
                      className="w-full bg-gradient-to-r from-[#0088F8] to-[#0068F0] hover:opacity-90 text-white font-bold py-3.5 rounded-xl text-sm transition-all shadow-md shadow-[#0088F8]/20 cursor-pointer flex items-center justify-center gap-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Enroll in this Course</span>
                    </button>

                    <a
                      href="https://wa.me/923136024723?text=Hi%20Techrution%20Institute%2C%20I%20want%20to%20enroll%20in%20the%20course"
                      target="_blank"
                      rel="noreferrer"
                      className="w-full bg-[#F8F8F8] hover:bg-[#0088F8]/10 text-[#0088F8] border border-[#0088F8]/30 font-semibold py-3 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Chat with Admissions Counselor</span>
                    </a>
                  </div>

                  {/* Checklist benefits */}
                  <div className="pt-4 border-t border-[#E5E7EB] space-y-2.5 text-xs text-[#6B7280]">
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#0088F8] flex-shrink-0" />
                      <span>Verified Industry Certificate</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#0088F8] flex-shrink-0" />
                      <span>Job Placement &amp; Freelance Support</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#0088F8] flex-shrink-0" />
                      <span>1-Month Mandatory Agency Internship</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#0088F8] flex-shrink-0" />
                      <span>Lifetime Access to LMS &amp; Recordings</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
