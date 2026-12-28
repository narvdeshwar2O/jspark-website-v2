import { useEffect, useRef, useState } from 'react';

export function LazyVideo({
  src,
  mobileSrc,
  poster,
  width = 1280,
  height = 720,
  className = '',
  containerClassName = '',
  objectFit = 'contain', // 'contain' prevents cropping text/diagrams on mobile
  ...props
}) {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const [isInView, setIsInView] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false
  );

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const onMobileChange = (e) => setIsMobile(e.matches);
    const onMotionChange = (e) => {
      setPrefersReducedMotion(e.matches);
      if (e.matches && videoRef.current) {
        videoRef.current.pause();
      }
    };

    mobileQuery.addEventListener('change', onMobileChange);
    motionQuery.addEventListener('change', onMotionChange);
    return () => {
      mobileQuery.removeEventListener('change', onMobileChange);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ObserverClass = typeof window !== 'undefined' ? window.IntersectionObserver : null;
    if (!ObserverClass) return;
    const observer = new ObserverClass(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (videoRef.current) {
          if (entry.isIntersecting && !prefersReducedMotion) {
            const playPromise = videoRef.current.play();
            if (playPromise !== undefined) {
              playPromise.catch(() => {});
            }
          } else {
            videoRef.current.pause();
          }
        }
      },
      {
        rootMargin: '100px 0px',
        threshold: 0.15,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  const activeSrc = isMobile && mobileSrc ? mobileSrc : src;

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full flex items-center justify-center overflow-hidden bg-black/90 ${containerClassName}`}
    >
      {/* Ambient background glow to make contain mode seamless without harsh black bars */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30 blur-2xl scale-125 pointer-events-none transition-opacity duration-700"
        style={{ backgroundImage: poster ? `url(${poster})` : undefined }}
      />

      <video
        ref={videoRef}
        src={isInView ? activeSrc : undefined}
        poster={poster}
        width={width}
        height={height}
        loading="lazy"
        autoPlay={!prefersReducedMotion}
        loop
        muted
        playsInline
        webkit-playsinline="true"
        preload="none"
        className={`relative z-10 w-full h-full ${
          objectFit === 'contain' ? 'object-contain' : 'object-contain md:object-cover'
        } ${className}`}
        {...props}
      />
    </div>
  );
}
