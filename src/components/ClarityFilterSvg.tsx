export function ClarityFilterSvg() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed h-0 w-0 overflow-hidden"
      focusable="false"
    >
      <defs>
        {/* Subtle photographic unsharp mask for crisp edges without halo artifacts */}
        <filter id="editorial-clarity" colorInterpolationFilters="sRGB">
          <feConvolveMatrix
            order="3"
            kernelMatrix="0 -0.14 0 -0.14 1.56 -0.14 0 -0.14 0"
            preserveAlpha="true"
          />
        </filter>
        <filter id="editorial-clarity-strong" colorInterpolationFilters="sRGB">
          <feConvolveMatrix
            order="3"
            kernelMatrix="0 -0.2 0 -0.2 1.8 -0.2 0 -0.2 0"
            preserveAlpha="true"
          />
        </filter>
      </defs>
    </svg>
  );
}
