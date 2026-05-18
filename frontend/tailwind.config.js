/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Scans all sub-directories for class injections
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#2563EB',   // Corporate Electric Blue
          secondary: '#0F172A', // Slate Dark Anchor (Sidebar & deep surfaces)
          surface: '#1E293B',   // Dark Accent Surface
          success: '#22C55E',   // Emerald Green Approval
          warning: '#F59E0B',   // Amber Gold Warning State
          danger: '#EF4444',    // Crimson Red Exception
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.04)',
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px -1px rgba(0, 0, 0, 0.01)',
      }
    },
  },
  plugins: [],
}