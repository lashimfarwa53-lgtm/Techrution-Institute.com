import React from 'react';
import { Clock, ArrowRight, BookmarkCheck } from 'lucide-react';
import { Course } from '../types';
import { EditableImage } from './EditableMedia';

interface CourseCardProps {
  course: Course;
  onViewDetail: (course: Course) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onViewDetail }) => {
  return (
    <div className="bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden hover:border-[#0088F8] hover:shadow-xl hover:shadow-[#0088F8]/10 transition-all duration-300 flex flex-col group">
      {/* Top Banner Image with Category Pill */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F8F8F8]">
        <EditableImage
          id={`course_card_img_${course.id}`}
          defaultSrc={course.image}
          alt={course.title}
          containerClassName="w-full h-full"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 pointer-events-none" />

        {/* Category Badge */}
        <div className="absolute bottom-3 left-3">
          <span className="px-3 py-1 rounded-lg bg-white/95 text-[#0088F8] border border-[#E5E7EB] text-[11px] font-mono font-bold tracking-wider uppercase shadow-xs">
            {course.categoryLabel}
          </span>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold text-[#101018] group-hover:text-[#0088F8] transition-colors font-['Sora'] leading-snug">
            {course.title}
          </h3>

          <p className="mt-2.5 text-xs sm:text-sm text-[#6B7280] leading-relaxed line-clamp-3">
            {course.shortDesc}
          </p>

          {/* Key Topics / Highlights */}
          {course.features && course.features.length > 0 && (
            <div className="mt-4 pt-3 border-t border-[#E5E7EB] space-y-1.5">
              {course.features.slice(0, 2).map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-[#101018]">
                  <BookmarkCheck className="w-3.5 h-3.5 text-[#0088F8] flex-shrink-0" />
                  <span className="truncate">{feat}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Meta Strip */}
        <div className="mt-6 pt-4 border-t border-[#E5E7EB] flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-[#6B7280] font-medium">
            <Clock className="w-3.5 h-3.5 text-[#0088F8]" />
            <span>{course.duration}</span>
          </div>

          <button
            onClick={() => onViewDetail(course)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0088F8] hover:text-[#0070F8] group-hover:translate-x-0.5 transition-all cursor-pointer"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
