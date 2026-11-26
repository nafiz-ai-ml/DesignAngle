import React from 'react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle({ compact = false }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      role="switch"
      aria-checked={isDark}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="inline-flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-full py-1 px-1.5 group cursor-pointer select-none"
    >
      {/* Left Label: Light */}
      {!compact && (
        <span
          className={`text-xs font-heading font-bold transition-colors duration-200 ${
            !isDark ? 'text-ink dark:text-white' : 'text-muted/60 dark:text-gray-500'
          }`}
        >
          Light
        </span>
      )}

      {/* Pill Track */}
      <span
        className={`relative inline-flex items-center w-12 h-6.5 p-0.5 rounded-full transition-all duration-300 shadow-inner ${
          isDark
            ? 'bg-gradient-to-r from-[#1E2336] to-[#2C3352] border border-white/15'
            : 'bg-gradient-to-r from-[#5B7CFA] to-[#7798FF] border border-[#4E6CE6]/30'
        }`}
      >
        {/* Subtle decorative stars/dots inside track (matching reference image) */}
        <span
          className={`absolute right-2 top-1.5 w-1 h-1 rounded-full bg-white/90 transition-opacity duration-300 ${
            isDark ? 'opacity-20' : 'opacity-95'
          }`}
        />
        <span
          className={`absolute right-3.5 bottom-2 w-0.5 h-0.5 rounded-full bg-white/80 transition-opacity duration-300 ${
            isDark ? 'opacity-15' : 'opacity-85'
          }`}
        />
        <span
          className={`absolute left-2 top-2 w-1 h-1 rounded-full bg-amber-300/90 transition-opacity duration-300 ${
            isDark ? 'opacity-90' : 'opacity-0'
          }`}
        />

        {/* Sliding White Circular Knob */}
        <span
          className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform duration-300 ease-out ${
            isDark ? 'translate-x-[22px]' : 'translate-x-0'
          }`}
        />
      </span>

      {/* Right Label: Dark */}
      {!compact && (
        <span
          className={`text-xs font-heading font-bold transition-colors duration-200 ${
            isDark ? 'text-white' : 'text-muted/60 dark:text-gray-400'
          }`}
        >
          Dark
        </span>
      )}
    </button>
  );
}
