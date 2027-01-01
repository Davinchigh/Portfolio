/**
 * PostCSS pipeline. Tailwind is the only plugin.
 */

/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    tailwindcss: {},
  },
}

export default config
