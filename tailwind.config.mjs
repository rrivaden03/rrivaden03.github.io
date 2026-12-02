/**
 * Design tokens for rominarivadeneira.com.
 *
 * Colour roles (use the role, not the raw Tailwind hue):
 *   brand  navy  engineering / primary actions / heading bars on light surfaces
 *   zest   lime  "now", current, live, personal highlight; heading bars on dark surfaces
 *   night        the dark band: deep brand navy surfaces + blue-tinted text (never stone on night)
 *   stone        every neutral on light surfaces — use Tailwind's stone scale directly
 *
 * Shared components that consume these live in src/components/ui/.
 */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,ts}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#1e3a8a', // blue-900
          hover: '#1e40af',   // blue-800
          soft: '#eff6ff',    // blue-50 — tag / chip fill
          ring: '#dbeafe',    // blue-100 — halos, decorative fills
          light: '#bfdbfe',   // blue-200 — brand text on dark surfaces
        },
        // Dark band: the brand's own night, not a generic near-black.
        // All text pairs verified ≥ 6:1 (muted on raised = 6.2:1).
        night: {
          DEFAULT: '#0d1a3a', // section canvas
          raised: '#16264f',  // cards on night
          line: '#2a3d70',    // borders / dividers on night
          soft: '#c8d2ea',    // secondary text on night
          muted: '#9aa8cc',   // labels / meta on night
        },
        zest: {
          DEFAULT: '#a3e635', // lime-400 — fills, marks on dark
          strong: '#84cc16',  // lime-500 — decorative marks on light
          soft: '#ecfccb',    // lime-100 — tag fill on light
          ink: '#3f6212',     // lime-800 — text on zest-soft
        },
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
