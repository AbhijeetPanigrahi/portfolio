import React from 'react';

export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden motion-reduce:hidden"
    >
      {/* Day mode: sunlit leaf shadows */}
      <img
        src="/assets/day_leaf_shadow.gif"
        alt=""
        className="absolute inset-0 h-full w-full object-cover mix-blend-multiply opacity-45 transition-opacity duration-700 dark:opacity-0"
      />
      {/* Warm directional morning sunlight wash */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,248,231,0.55)_0%,rgba(243,239,230,0)_60%)] transition-opacity duration-700 dark:opacity-0" />

      {/* Night mode: moonlit leaf shadows */}
      <img
        src="/assets/night_leaf_shadow.gif"
        alt=""
        className="absolute inset-0 h-full w-full object-cover mix-blend-screen opacity-0 transition-opacity duration-700 dark:opacity-40"
      />
      {/* Subtle cool moonlit top-right glow */}
      <div className="absolute inset-0 opacity-0 bg-[radial-gradient(ellipse_at_top_right,rgba(148,163,184,0.12)_0%,transparent_60%)] transition-opacity duration-700 dark:opacity-100" />
    </div>
  );
}
