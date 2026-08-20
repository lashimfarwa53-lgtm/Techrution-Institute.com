import React, { useState } from 'react';
import { TopBar } from './components/TopBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CourseCard } from './components/CourseCard';
import { CourseDetailPage } from './components/CourseDetailPage';
import { StatsSection } from './components/StatsSection';
import { FaqSection } from './components/FaqSection';
import { ArticlesSection } from './components/ArticlesSection';
import { AIUniversityPage } from './components/AIUniversityPage';
import { AIKidsPage } from './components/AIKidsPage';
import { CoworkSpacePage } from './components/CoworkSpacePage';
import { MITDigitalServicesPage } from './components/MITDigitalServicesPage';
import { Footer } from './components/Footer';
import { EnrollModal } from './components/EnrollModal';
import { ImageLightboxModal } from './components/ImageLightboxModal';
import { InfoModal } from './components/InfoModals';
import { ArticleModal } from './components/ArticleModal';
import { WhatsAppButton } from './components/WhatsAppButton';
import { COURSES_DATA } from './data/coursesData';
import { Course, Article } from './types';
import { Sparkles, Search, Loader2 } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('courses');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isLoadingCourse, setIsLoadingCourse] = useState<boolean>(false);

  // Modals state
  const [enrollModalOpen, setEnrollModalOpen] = useState<boolean>(false);
  const [enrollCourseId, setEnrollCourseId] = useState<string | undefined>();
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [lightboxImgSrc, setLightboxImgSrc] = useState<string>('');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [infoModalType, setInfoModalType] = useState<
    'ai-kids' | 'services' | 'cowork-space' | null
  >(null);

  // Featured AI Course (First item)
  const featuredCourse = COURSES_DATA[0];

  // Filter courses
  const filteredCourses = COURSES_DATA.filter((course) => {
    const matchesCategory =
      selectedCategory === 'all' || course.category === selectedCategory;
    const matchesSearch =
      !searchQuery ||
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSelectTab = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (
      tab === 'courses' ||
      tab === 'ai-university' ||
      tab === 'ai-kids' ||
      tab === 'cowork-space' ||
      tab === 'services'
    ) {
      setSelectedCourse(null);
    }
  };

  const handleViewCourseDetail = (course: Course) => {
    setIsLoadingCourse(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    setTimeout(() => {
      setSelectedCourse(course);
      setIsLoadingCourse(false);
    }, 300);
  };

  const handleBackToCourses = () => {
    setSelectedCourse(null);
    setActiveTab('courses');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenEnroll = (courseId?: string) => {
    setEnrollCourseId(courseId || selectedCourse?.id || 'ai-automation-mastery');
    setEnrollModalOpen(true);
  };

  const handleOpenImageLightbox = (imgSrc: string) => {
    setLightboxImgSrc(imgSrc);
    setLightboxOpen(true);
  };

  const handleSelectArticle = (article: Article) => {
    setSelectedArticle(article);
  };

  return (
    <div className="min-h-screen bg-[#F8F8F8] text-[#101018] font-sans selection:bg-[#0088F8] selection:text-white relative">
      {/* Top Notification Bar (Hidden on Services since Services has its own branded bar) */}
      {activeTab !== 'services' && <TopBar />}

      {/* Main Navigation Bar */}
      {activeTab !== 'services' && (
        <Navbar
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          onOpenEnroll={handleOpenEnroll}
        />
      )}

      {/* Loading state transition */}
      {isLoadingCourse && (
        <div className="fixed inset-0 z-50 bg-[#101018]/90 backdrop-blur-md flex flex-col items-center justify-center text-center p-6 animate-in fade-in duration-150">
          <Loader2 className="w-12 h-12 text-[#0088F8] animate-spin mb-4" />
          <div className="text-xl font-bold text-white font-['Sora'] tracking-wide">
            Loading...
          </div>
          <div className="text-xs font-mono text-[#0098F8] mt-1">
            TECHRUTION INSTITUTE
          </div>
        </div>
      )}

      {/* Main View Router */}
      <main>
        {selectedCourse ? (
          /* Course Detail View */
          <CourseDetailPage
            course={selectedCourse}
            onBack={handleBackToCourses}
            onOpenEnroll={handleOpenEnroll}
            onOpenImageModal={handleOpenImageLightbox}
            onSelectArticle={handleSelectArticle}
          />
        ) : activeTab === 'services' ? (
          /* Dedicated MIT Digital Agency & Services Experience */
          <MITDigitalServicesPage
            onBackToAcademy={() => handleSelectTab('courses')}
          />
        ) : activeTab === 'ai-university' ? (
          /* Full AI University Dedicated Page */
          <AIUniversityPage
            onOpenEnroll={handleOpenEnroll}
            onSelectCoursesTab={() => handleSelectTab('courses')}
          />
        ) : activeTab === 'ai-kids' ? (
          /* Full AI Kids Dedicated Page */
          <AIKidsPage
            onOpenEnroll={handleOpenEnroll}
            onSelectCoursesTab={() => handleSelectTab('courses')}
          />
        ) : activeTab === 'cowork-space' ? (
          /* Full Cowork Space Dedicated Page */
          <CoworkSpacePage />
        ) : (
          /* Courses Catalog View */
          <div>
            {/* Hero Banner Section */}
            <HeroSection
              featuredCourse={featuredCourse}
              onViewCourseDetail={handleViewCourseDetail}
            />

            {/* Courses Catalog & Filter Section */}
            <section id="courses-catalog" className="py-16 sm:py-24 bg-[#F8F8F8]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Catalog Header */}
                <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0088F8]/10 border border-[#0088F8]/20 text-[#0088F8] text-xs font-mono font-bold uppercase mb-3">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>UNLEASH YOUR POTENTIAL</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#101018] font-['Sora'] tracking-tight">
                    Master the <span className="text-[#0088F8]">Digital Frontier</span>
                  </h2>
                  <p className="mt-4 text-sm sm:text-base text-[#6B7280] leading-relaxed">
                    Deep dive into specialized tracks designed by industry experts. From core development to advanced AI, we have it all covered.
                  </p>

                  {/* Search Bar */}
                  <div className="mt-8 max-w-md mx-auto relative">
                    <Search className="w-4 h-4 text-[#6B7280] absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search courses by keyword (e.g. AI, Full Stack, Shopify)..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-white border border-[#E5E7EB] rounded-full pl-11 pr-14 py-3 text-xs sm:text-sm text-[#101018] placeholder-[#6B7280]/70 focus:outline-none focus:border-[#0088F8] transition-colors shadow-xs"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery('')}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[#6B7280] hover:text-[#101018] cursor-pointer"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>

                {/* Filter Categories Tabs */}
                <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-12">
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      selectedCategory === 'all'
                        ? 'bg-gradient-to-r from-[#0088F8] to-[#0068F0] text-white shadow-md shadow-[#0088F8]/25 border border-[#0088F8]'
                        : 'bg-white border border-[#E5E7EB] text-[#6B7280] hover:text-[#101018] hover:border-[#0088F8]'
                    }`}
                  >
                    All Programs
                  </button>

                  <button
                    onClick={() => setSelectedCategory('ai')}
                    className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      selectedCategory === 'ai'
                        ? 'bg-gradient-to-r from-[#0088F8] to-[#0068F0] text-white shadow-md shadow-[#0088F8]/25 border border-[#0088F8]'
                        : 'bg-white border border-[#E5E7EB] text-[#6B7280] hover:text-[#101018] hover:border-[#0088F8]'
                    }`}
                  >
                    AI &amp; Robotics
                  </button>

                  <button
                    onClick={() => setSelectedCategory('web-dev')}
                    className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      selectedCategory === 'web-dev'
                        ? 'bg-gradient-to-r from-[#0088F8] to-[#0068F0] text-white shadow-md shadow-[#0088F8]/25 border border-[#0088F8]'
                        : 'bg-white border border-[#E5E7EB] text-[#6B7280] hover:text-[#101018] hover:border-[#0088F8]'
                    }`}
                  >
                    Web Development
                  </button>

                  <button
                    onClick={() => setSelectedCategory('ecommerce')}
                    className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      selectedCategory === 'ecommerce'
                        ? 'bg-gradient-to-r from-[#0088F8] to-[#0068F0] text-white shadow-md shadow-[#0088F8]/25 border border-[#0088F8]'
                        : 'bg-white border border-[#E5E7EB] text-[#6B7280] hover:text-[#101018] hover:border-[#0088F8]'
                    }`}
                  >
                    E-Commerce
                  </button>

                  <button
                    onClick={() => setSelectedCategory('marketing')}
                    className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      selectedCategory === 'marketing'
                        ? 'bg-gradient-to-r from-[#0088F8] to-[#0068F0] text-white shadow-md shadow-[#0088F8]/25 border border-[#0088F8]'
                        : 'bg-white border border-[#E5E7EB] text-[#6B7280] hover:text-[#101018] hover:border-[#0088F8]'
                    }`}
                  >
                    Digital Marketing
                  </button>

                  <button
                    onClick={() => setSelectedCategory('design')}
                    className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      selectedCategory === 'design'
                        ? 'bg-gradient-to-r from-[#0088F8] to-[#0068F0] text-white shadow-md shadow-[#0088F8]/25 border border-[#0088F8]'
                        : 'bg-white border border-[#E5E7EB] text-[#6B7280] hover:text-[#101018] hover:border-[#0088F8]'
                    }`}
                  >
                    Graphic &amp; UI/UX
                  </button>

                  <button
                    onClick={() => setSelectedCategory('automation')}
                    className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      selectedCategory === 'automation'
                        ? 'bg-gradient-to-r from-[#0088F8] to-[#0068F0] text-white shadow-md shadow-[#0088F8]/25 border border-[#0088F8]'
                        : 'bg-white border border-[#E5E7EB] text-[#6B7280] hover:text-[#101018] hover:border-[#0088F8]'
                    }`}
                  >
                    Automation
                  </button>
                </div>

                {/* Course Grid */}
                {filteredCourses.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {filteredCourses.map((course) => (
                      <CourseCard
                        key={course.id}
                        course={course}
                        onViewDetail={handleViewCourseDetail}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="bg-white border border-[#E5E7EB] rounded-3xl p-12 text-center max-w-md mx-auto shadow-sm">
                    <p className="text-[#6B7280] text-sm">
                      No courses found matching &quot;{searchQuery}&quot;.
                    </p>
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory('all');
                      }}
                      className="mt-4 px-5 py-2 rounded-xl bg-gradient-to-r from-[#0088F8] to-[#0068F0] text-white text-xs font-bold cursor-pointer"
                    >
                      Reset Filters
                    </button>
                  </div>
                )}
              </div>
            </section>

            {/* Why Learn with TI? Stats Section */}
            <StatsSection />

            {/* Course FAQs Section */}
            <FaqSection />

            {/* Industry Insights / Articles */}
            <ArticlesSection onSelectArticle={handleSelectArticle} />
          </div>
        )}
      </main>

      {/* Footer (Hidden on Services since Services has its own branded footer) */}
      {activeTab !== 'services' && (
        <Footer
          onSelectTab={handleSelectTab}
          onOpenEnroll={() => handleOpenEnroll()}
        />
      )}

      {/* Floating WhatsApp Action Button */}
      {activeTab !== 'services' && <WhatsAppButton />}

      {/* Enrollment Modal */}
      <EnrollModal
        isOpen={enrollModalOpen}
        onClose={() => setEnrollModalOpen(false)}
        initialCourseId={enrollCourseId}
      />

      {/* Image Lightbox Modal for Syllabus Flyer */}
      <ImageLightboxModal
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        imgSrc={lightboxImgSrc}
      />

      {/* Full Article Modal */}
      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onOpenEnroll={() => handleOpenEnroll()}
      />

      {/* Additional Info Modals (AI Kids, Services, Cowork Space) */}
      <InfoModal
        type={infoModalType}
        onClose={() => setInfoModalType(null)}
        onOpenEnroll={() => handleOpenEnroll()}
      />
    </div>
  );
}
