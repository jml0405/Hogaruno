/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: NativeWind v4 uses a different content structure if using the preset, 
  // but standard paths usually work. 
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter_400Regular', 'System'],
        medium: ['Inter_500Medium', 'System'],
        bold: ['Inter_700Bold', 'System'],
      },
      colors: {
        primary: {
          DEFAULT: '#6366F1', // Indigo 500 - More vibrant
          foreground: '#FFFFFF',
          100: '#E0E7FF',
          200: '#C7D2FE',
          300: '#A5B4FC',
          400: '#818CF8',
          500: '#6366F1',
          600: '#4F46E5',
          700: '#4338CA',
          800: '#3730A3',
          900: '#312E81',
        },
        secondary: {
          DEFAULT: '#8B5CF6', // Violet 500
          foreground: '#FFFFFF',
        },
        accent: {
          DEFAULT: '#F43F5E', // Rose 500
          foreground: '#FFFFFF',
        },
        background: '#F8FAFC', // Slate 50 - Cleaner background
        surface: '#FFFFFF',
        surfaceHighlight: '#F1F5F9', // Slate 100
        text: '#0F172A', // Slate 900
        textLight: '#64748B', // Slate 500
        muted: '#94A3B8', // Slate 400
        danger: '#EF4444', // Red 500
        success: '#10B981', // Emerald 500
        warning: '#F59E0B', // Amber 500
      },
    },
  },
  plugins: [],
}
