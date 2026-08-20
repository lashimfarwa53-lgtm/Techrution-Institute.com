import React, { useState, useEffect, useRef } from 'react';
import { Camera, Video, Edit3, X, Check, RotateCcw, Upload, Link as LinkIcon } from 'lucide-react';

// Storage Helper
export const getStoredMedia = (key: string, fallback: string): string => {
  if (typeof window === 'undefined') return fallback;
  try {
    const item = localStorage.getItem(`ti_media_${key}`);
    return item ? item : fallback;
  } catch (e) {
    return fallback;
  }
};

export const setStoredMedia = (key: string, value: string): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(`ti_media_${key}`, value);
  } catch (e) {
    console.error('Failed to save to localStorage', e);
  }
};

export const removeStoredMedia = (key: string): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(`ti_media_${key}`);
  } catch (e) {
    console.error('Failed to remove from localStorage', e);
  }
};

// Helper for YouTube, Facebook & video embed format
export const formatVideoEmbedUrl = (url: string): string => {
  if (!url) return '';
  const trimmed = url.trim();

  // Facebook Video Embed support (e.g. fb.watch, facebook.com/watch, facebook.com/.../videos/..., web.facebook.com)
  if (
    trimmed.includes('facebook.com') ||
    trimmed.includes('fb.watch') ||
    trimmed.includes('fb.com') ||
    trimmed.includes('fb.me')
  ) {
    if (trimmed.includes('facebook.com/plugins/video.php')) {
      return trimmed;
    }
    return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(trimmed)}&show_text=0&autoplay=1`;
  }

  // YouTube Embed
  if (trimmed.includes('youtube.com/embed/')) {
    return trimmed.includes('autoplay') ? trimmed : `${trimmed}${trimmed.includes('?') ? '&' : '?'}autoplay=1`;
  }
  if (trimmed.includes('youtu.be/')) {
    const id = trimmed.split('youtu.be/')[1]?.split('?')[0];
    return `https://www.youtube.com/embed/${id}?autoplay=1`;
  }
  if (trimmed.includes('youtube.com/watch')) {
    try {
      const urlObj = new URL(trimmed);
      const id = urlObj.searchParams.get('v');
      return id ? `https://www.youtube.com/embed/${id}?autoplay=1` : trimmed;
    } catch {
      return trimmed;
    }
  }
  if (trimmed.includes('youtube.com/shorts/')) {
    const id = trimmed.split('youtube.com/shorts/')[1]?.split('?')[0];
    return `https://www.youtube.com/embed/${id}?autoplay=1`;
  }

  // Vimeo Embed
  if (trimmed.includes('vimeo.com/') && !trimmed.includes('player.vimeo.com')) {
    const id = trimmed.split('vimeo.com/')[1]?.split('?')[0];
    return `https://player.vimeo.com/video/${id}?autoplay=1`;
  }

  return trimmed;
};

export const formatYouTubeEmbedUrl = formatVideoEmbedUrl;

// ----------------------------------------------------
// 1. EDITABLE IMAGE COMPONENT
// ----------------------------------------------------
interface EditableImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  id: string;
  defaultSrc: string;
  label?: string;
  containerClassName?: string;
  badgePosition?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  fallbackContent?: React.ReactNode;
}

export const EditableImage: React.FC<EditableImageProps> = ({
  id,
  defaultSrc,
  label = 'Replace Image',
  containerClassName = '',
  badgePosition = 'top-right',
  className = '',
  alt = 'Image',
  fallbackContent,
  ...props
}) => {
  const [currentSrc, setCurrentSrc] = useState<string>(() => getStoredMedia(id, defaultSrc));
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inputUrl, setInputUrl] = useState('');
  const [previewSrc, setPreviewSrc] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setCurrentSrc(getStoredMedia(id, defaultSrc));
  }, [id, defaultSrc]);

  const handleOpenModal = (e: React.MouseEvent) => {
    e.stopPropagation();
    setInputUrl(currentSrc === defaultSrc ? '' : currentSrc);
    setPreviewSrc(currentSrc);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const finalSrc = inputUrl.trim() || previewSrc || defaultSrc;
    setCurrentSrc(finalSrc);
    setStoredMedia(id, finalSrc);
    setIsModalOpen(false);
  };

  const handleReset = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSrc(defaultSrc);
    removeStoredMedia(id);
    setPreviewSrc(defaultSrc);
    setInputUrl('');
    setIsModalOpen(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setPreviewSrc(base64String);
        setInputUrl(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const positionClasses = {
    'top-right': 'top-2 right-2',
    'top-left': 'top-2 left-2',
    'bottom-right': 'bottom-2 right-2',
    'bottom-left': 'bottom-2 left-2',
  }[badgePosition];

  return (
    <div className={`relative group/editable overflow-hidden ${containerClassName}`}>
      {currentSrc ? (
        <img src={currentSrc} alt={alt} className={className} {...props} />
      ) : fallbackContent ? (
        <>{fallbackContent}</>
      ) : (
        <img src={defaultSrc} alt={alt} className={className} {...props} />
      )}

      {/* Edit Image Button Overlay */}
      <button
        type="button"
        onClick={handleOpenModal}
        title="Click to replace this image"
        className={`absolute ${positionClasses} z-20 opacity-0 group-hover/editable:opacity-100 transition-opacity duration-200 bg-[#082D28]/90 hover:bg-[#087A6D] text-white border border-[#43D99A]/60 px-2.5 py-1.5 rounded-lg text-xs font-mono font-semibold flex items-center gap-1.5 backdrop-blur-md shadow-lg cursor-pointer active:scale-95`}
      >
        <Camera className="w-3.5 h-3.5 text-[#43D99A]" />
        <span>Edit Image</span>
      </button>

      {/* Replace Image Modal */}
      {isModalOpen && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-150"
        >
          <div className="bg-white border border-[#E5ECEA] rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl text-[#092B28] space-y-5">
            <div className="flex items-center justify-between border-b border-[#E5ECEA] pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#DDF4EE] text-[#087A6D] flex items-center justify-center">
                  <Camera className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold font-['Sora'] text-[#092B28]">
                    Replace / Edit Image
                  </h3>
                  <div className="text-[10px] font-mono text-[#697586] uppercase">
                    ID: {id}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F5FBF9] hover:bg-[#E5ECEA] flex items-center justify-center text-[#697586] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Preview Box */}
            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-slate-100 border border-[#E5ECEA] flex items-center justify-center">
              <img
                src={previewSrc || currentSrc}
                alt="Preview"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = defaultSrc;
                }}
              />
              <div className="absolute top-2 left-2 bg-[#082D28]/80 text-[#43D99A] text-[10px] font-mono px-2 py-0.5 rounded">
                Live Preview
              </div>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              {/* URL Input */}
              <div>
                <label className="block text-xs font-mono font-semibold text-[#092B28] mb-1.5 uppercase">
                  Paste Image URL (Web Link)
                </label>
                <div className="relative">
                  <LinkIcon className="w-4 h-4 text-[#697586] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="url"
                    placeholder="https://example.com/my-image.jpg"
                    value={inputUrl}
                    onChange={(e) => {
                      setInputUrl(e.target.value);
                      if (e.target.value.trim()) setPreviewSrc(e.target.value.trim());
                    }}
                    className="w-full bg-[#F5FBF9] border border-[#E5ECEA] rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-[#092B28] focus:outline-none focus:border-[#087A6D]"
                  />
                </div>
              </div>

              {/* Upload Local File Option */}
              <div>
                <label className="block text-xs font-mono font-semibold text-[#092B28] mb-1.5 uppercase">
                  OR Upload From Computer / Mobile
                </label>
                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-2.5 px-4 rounded-xl border border-dashed border-[#087A6D]/60 hover:bg-[#DDF4EE]/40 text-[#087A6D] text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Upload className="w-4 h-4" />
                  <span>Choose Image File...</span>
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-3.5 py-2 rounded-xl text-xs font-mono font-semibold text-red-600 hover:bg-red-50 flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset to Default</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 rounded-xl border border-[#E5ECEA] text-xs font-semibold text-[#697586] hover:text-[#092B28] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-[#087A6D] hover:bg-[#082D28] text-white text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Apply Image</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// ----------------------------------------------------
// 2. EDITABLE VIDEO COMPONENT
// ----------------------------------------------------
interface EditableVideoProps {
  id: string;
  defaultVideoUrl: string;
  defaultThumbnail?: string;
  title: string;
  author?: string;
  aspectRatio?: 'video' | 'square' | 'wide';
  containerClassName?: string;
}

export const EditableVideo: React.FC<EditableVideoProps> = ({
  id,
  defaultVideoUrl,
  defaultThumbnail = 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
  title,
  author,
  aspectRatio = 'video',
  containerClassName = '',
}) => {
  const [videoUrl, setVideoUrl] = useState<string>(() => getStoredMedia(`video_${id}`, defaultVideoUrl));
  const [thumbnail, setThumbnail] = useState<string>(() => getStoredMedia(`thumb_${id}`, defaultThumbnail));
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [inputVideoUrl, setInputVideoUrl] = useState<string>('');
  const [inputThumbUrl, setInputThumbUrl] = useState<string>('');

  useEffect(() => {
    setVideoUrl(getStoredMedia(`video_${id}`, defaultVideoUrl));
    setThumbnail(getStoredMedia(`thumb_${id}`, defaultThumbnail));
  }, [id, defaultVideoUrl, defaultThumbnail]);

  const handleOpenModal = (e: React.MouseEvent) => {
    e.stopPropagation();
    setInputVideoUrl(videoUrl);
    setInputThumbUrl(thumbnail);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVideoUrl.trim()) {
      const formatted = formatYouTubeEmbedUrl(inputVideoUrl.trim());
      setVideoUrl(formatted);
      setStoredMedia(`video_${id}`, formatted);
    }
    if (inputThumbUrl.trim()) {
      setThumbnail(inputThumbUrl.trim());
      setStoredMedia(`thumb_${id}`, inputThumbUrl.trim());
    }
    setIsModalOpen(false);
    setIsPlaying(true);
  };

  const handleReset = (e: React.MouseEvent) => {
    e.stopPropagation();
    setVideoUrl(defaultVideoUrl);
    setThumbnail(defaultThumbnail);
    removeStoredMedia(`video_${id}`);
    removeStoredMedia(`thumb_${id}`);
    setIsPlaying(false);
    setIsModalOpen(false);
  };

  const aspectClass = {
    video: 'aspect-[16/9]',
    square: 'aspect-square',
    wide: 'aspect-[21/9]',
  }[aspectRatio];

  return (
    <div className={`relative rounded-3xl overflow-hidden bg-[#082D28] border border-[#E5ECEA] shadow-xl group/video ${aspectClass} ${containerClassName}`}>
      {/* Top Edit / Add Video Button */}
      <div className="absolute top-3 right-3 z-30 flex items-center gap-1.5">
        <button
          type="button"
          onClick={handleOpenModal}
          title="Add or Change Video URL"
          className="bg-[#082D28]/90 hover:bg-[#087A6D] text-white border border-[#43D99A]/50 text-xs font-mono font-semibold px-2.5 py-1.5 rounded-xl flex items-center gap-1.5 backdrop-blur-md shadow-md cursor-pointer transition-colors active:scale-95"
        >
          <Video className="w-3.5 h-3.5 text-[#43D99A]" />
          <span>{videoUrl !== defaultVideoUrl ? 'Edit Video' : '+ Add Video'}</span>
        </button>

        {videoUrl !== defaultVideoUrl && (
          <button
            type="button"
            onClick={handleReset}
            title="Reset video to default"
            className="bg-red-900/80 hover:bg-red-800 text-white text-[11px] font-mono px-2 py-1.5 rounded-xl border border-red-500/50 cursor-pointer"
          >
            Reset
          </button>
        )}
      </div>

      {!isPlaying ? (
        <>
          <img
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover opacity-85 group-hover/video:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

          {/* Big Center Play Button */}
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#087A6D] hover:bg-[#43D99A] text-white hover:text-[#092B28] flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 cursor-pointer"
            aria-label={`Play ${title}`}
          >
            <div className="w-0 h-0 border-y-[10px] sm:border-y-[12px] border-y-transparent border-l-[16px] sm:border-l-[20px] border-l-current ml-1" />
          </button>

          {/* Bottom Info */}
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs sm:text-sm">
            <span className="font-semibold line-clamp-1">{title}</span>
            {author && <span className="font-mono text-slate-300 text-xs shrink-0 ml-2">{author}</span>}
          </div>
        </>
      ) : (
        <iframe
          className="w-full h-full"
          src={videoUrl}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )}

      {/* Video Modal Form */}
      {isModalOpen && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-150"
        >
          <div className="bg-white border border-[#E5ECEA] rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl text-[#092B28] space-y-5">
            <div className="flex items-center justify-between border-b border-[#E5ECEA] pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#DDF4EE] text-[#087A6D] flex items-center justify-center">
                  <Video className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold font-['Sora'] text-[#092B28]">
                    Add / Replace Video URL
                  </h3>
                  <div className="text-[10px] font-mono text-[#697586] uppercase">
                    ID: {id}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F5FBF9] hover:bg-[#E5ECEA] flex items-center justify-center text-[#697586] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-mono font-semibold text-[#092B28] mb-1.5 uppercase">
                  Paste YouTube or Facebook Video Link / URL
                </label>
                <input
                  type="url"
                  required
                  placeholder="https://www.youtube.com/... or https://www.facebook.com/watch/?v=... or https://fb.watch/..."
                  value={inputVideoUrl}
                  onChange={(e) => setInputVideoUrl(e.target.value)}
                  className="w-full bg-[#F5FBF9] border border-[#E5ECEA] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#092B28] focus:outline-none focus:border-[#087A6D]"
                />
                <p className="text-[11px] text-[#697586] mt-1">
                  Supports YouTube videos/Shorts and Facebook video/reel links.
                </p>
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold text-[#092B28] mb-1.5 uppercase">
                  Custom Video Poster Image URL (Optional)
                </label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={inputThumbUrl}
                  onChange={(e) => setInputThumbUrl(e.target.value)}
                  className="w-full bg-[#F5FBF9] border border-[#E5ECEA] rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#092B28] focus:outline-none focus:border-[#087A6D]"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-3.5 py-2 rounded-xl text-xs font-mono font-semibold text-red-600 hover:bg-red-50 flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset to Default</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 rounded-xl border border-[#E5ECEA] text-xs font-semibold text-[#697586] hover:text-[#092B28] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-[#087A6D] hover:bg-[#082D28] text-white text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Save &amp; Play Video</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
