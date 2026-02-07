import React, { useState, useEffect, useRef } from 'react';

const CHECKPOINTS = [
  { percent: 20, label: 'Beef', image: '/ingredients/beef.png' },
  { percent: 40, label: 'Chicken', image: '/ingredients/chicken.png' },
  { percent: 60, label: 'Sofrito', image: '/ingredients/sofrito.png' },
  { percent: 80, label: 'Dough', image: '/ingredients/dough.png' },
];

const IngredientIcon: React.FC<{ name: string }> = ({ name }) => {
  const iconClass = 'w-full h-full p-1';
  if (name === 'Beef') {
    return (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="#8B4513" strokeWidth="1.5" strokeLinecap="round">
        <ellipse cx="12" cy="12" rx="6" ry="5" fill="#A0522D" fillOpacity="0.9" />
        <path d="M8 10c0-1 1.5-2 4-2s4 1 4 2M8 14c0 1 1.5 2 4 2s4-1 4-2" stroke="#5D3A1A" strokeWidth="1" />
      </svg>
    );
  }
  if (name === 'Chicken') {
    return (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="#C4A574" strokeWidth="1.5">
        <path d="M12 6c-2 0-3 2-3 4 0 1 .5 2 1 2.5L8 16l2 2 2-2-2-3.5c.5-.5 1-1.5 1-2.5 0-2-1-4-3-4z" fill="#D4A574" stroke="#8B7355" />
        <circle cx="12" cy="10" r="2" fill="#E8D4B8" stroke="#8B7355" strokeWidth="1" />
      </svg>
    );
  }
  if (name === 'Sofrito') {
    return (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="#228B22" strokeWidth="1.5">
        <path d="M12 4c-2 4 0 8 0 12M9 8c2 2 4 2 6 0M15 8c-2 2-4 2-6 0" stroke="#2E8B2E" />
        <ellipse cx="12" cy="14" rx="4" ry="5" fill="#3CB371" fillOpacity="0.8" stroke="#2E8B2E" />
        <path d="M10 6l2 2 2-2" stroke="#228B22" strokeWidth="1" />
      </svg>
    );
  }
  if (name === 'Dough') {
    return (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="#DEB887" strokeWidth="1.5">
        <circle cx="12" cy="12" r="7" fill="#F5DEB3" stroke="#BC8F8F" />
        <path d="M8 12h8M12 8v8" stroke="#D2B48C" strokeWidth="1" opacity="0.8" />
      </svg>
    );
  }
  return null;
};

const SHOW_AFTER_PERCENT = 10;
const HIDE_BELOW_PERCENT = 5;

const SIZZLE_DURATION_MS = 2000;

const ScrollProgressBar: React.FC = () => {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [hasReachedThreshold, setHasReachedThreshold] = useState(false);
  const [isHiding, setIsHiding] = useState(false);
  const [isShowing, setIsShowing] = useState(false);
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const showTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isHidingRef = useRef(false);
  const hasReachedThresholdRef = useRef(false);

  hasReachedThresholdRef.current = hasReachedThreshold;

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const percent = height > 0 ? Math.min(100, Math.round((winScroll / height) * 100)) : 0;
      setScrollPercent(percent);

      const alreadyVisible = hasReachedThresholdRef.current;

      // Past show threshold: bar should be visible
      if (percent >= SHOW_AFTER_PERCENT) {
        if (hideTimeoutRef.current) {
          clearTimeout(hideTimeoutRef.current);
          hideTimeoutRef.current = null;
        }
        isHidingRef.current = false;
        setIsHiding(false);
        if (!alreadyVisible) {
          hasReachedThresholdRef.current = true;
          setHasReachedThreshold(true);
          setIsShowing(true);
          if (showTimeoutRef.current) clearTimeout(showTimeoutRef.current);
          showTimeoutRef.current = setTimeout(() => {
            setIsShowing(false);
            showTimeoutRef.current = null;
          }, SIZZLE_DURATION_MS);
        }
        return;
      }

      // Below hide threshold: start hide after delay
      if (percent <= HIDE_BELOW_PERCENT) {
        if (showTimeoutRef.current) {
          clearTimeout(showTimeoutRef.current);
          showTimeoutRef.current = null;
        }
        if (alreadyVisible && !isHidingRef.current) {
          isHidingRef.current = true;
          setIsHiding(true);
          hideTimeoutRef.current = setTimeout(() => {
            hasReachedThresholdRef.current = false;
            setHasReachedThreshold(false);
            setIsHiding(false);
            isHidingRef.current = false;
            hideTimeoutRef.current = null;
          }, SIZZLE_DURATION_MS);
        }
        return;
      }

      // Between 5% and 10%: cancel any pending hide so bar stays visible
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
        hideTimeoutRef.current = null;
      }
      isHidingRef.current = false;
      setIsHiding(false);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
      if (showTimeoutRef.current) clearTimeout(showTimeoutRef.current);
    };
  }, []);

  const barVisible = hasReachedThreshold || isHiding;
  const visibilityClass = !barVisible
    ? 'opacity-0 invisible'
    : isHiding
      ? 'scroll-bar-sizzle-out'
      : isShowing
        ? 'scroll-bar-sizzle-in'
        : '';

  return (
    <div
      className={`fixed right-0 top-1/2 -translate-y-1/2 w-20 hidden md:flex flex-col items-center py-3 px-2 bg-pr-blue rounded-l-lg border-2 border-pr-red z-40 pointer-events-none ${visibilityClass}`}
      style={
        !barVisible
          ? { boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15), inset 0 -1px 0 rgba(0,0,0,0.08), -6px 0 16px rgba(0,0,0,0.25)' }
          : undefined
      }
      aria-hidden
    >
      {/* Progress at top */}
      <div className="text-center mb-2">
        <div className="text-white font-bold text-lg tabular-nums leading-none">
          {scrollPercent}%
        </div>
        <div className="text-white/90 text-[10px] uppercase tracking-wider mt-0.5">
          {scrollPercent >= 100 ? 'Complete' : 'Scroll'}
        </div>
      </div>

      {/* Vertical progress bar */}
      <div className="w-1 bg-white/20 rounded-full h-14 overflow-hidden mb-2">
        <div
          className="w-full bg-pr-red rounded-full transition-all duration-150 ease-out"
          style={{ height: `${scrollPercent}%` }}
        />
      </div>

      {/* Checkpoints stacked */}
      <div className="flex flex-col gap-1">
        {CHECKPOINTS.map(({ percent, label, image }) => {
          const isRevealed = scrollPercent >= percent;
          return (
            <div
              key={percent}
              className="flex flex-col items-center gap-0.5"
            >
              <div className={`relative flex-shrink-0 ${isRevealed ? 'overflow-visible' : 'overflow-hidden'}`}>
                <div
                  className={`w-10 h-10 rounded-full border overflow-hidden bg-cream shadow transition-all duration-300 flex items-center justify-center relative z-0 ${
                    isRevealed ? 'opacity-100 border-pr-red' : 'opacity-50 border-white/30'
                  }`}
                  title={label}
                >
                  {image ? (
                    <img
                      src={image}
                      alt={label}
                      className="w-full h-full object-cover object-center block"
                    />
                  ) : (
                    <IngredientIcon name={label} />
                  )}
                </div>
                {isRevealed && (
                  <div className="absolute inset-0 pointer-events-none z-10" aria-hidden>
                    <div className="steam-wisp-sm" />
                    <div className="steam-wisp-sm" />
                    <div className="steam-wisp-sm" />
                  </div>
                )}
              </div>
              <span className="text-white/90 text-[9px] uppercase tracking-wider font-medium leading-tight text-center max-w-[48px]">
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ScrollProgressBar;
