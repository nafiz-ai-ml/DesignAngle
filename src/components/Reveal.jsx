import React, { useEffect, useRef, useState } from 'react';

export default function Reveal({
  children,
  className = '',
  delay = 0,
  direction = 'up', // 'up' | 'down' | 'left' | 'right' | 'scale'
  threshold = 0.08,
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const hiddenTransforms = {
    up: 'translate-y-10 opacity-0 blur-[2px]',
    down: '-translate-y-10 opacity-0 blur-[2px]',
    left: 'translate-x-10 opacity-0 blur-[2px]',
    right: '-translate-x-10 opacity-0 blur-[2px]',
    scale: 'scale-[0.96] opacity-0 blur-[2px]',
  };

  const visibleTransforms = 'translate-y-0 translate-x-0 scale-100 opacity-100 blur-0';

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
        isVisible ? visibleTransforms : hiddenTransforms[direction] || hiddenTransforms.up
      } ${className}`}
    >
      {children}
    </div>
  );
}
