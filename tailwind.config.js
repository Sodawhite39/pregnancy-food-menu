/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        // 陶土橙 - 主色，温暖有食欲
        terracotta: {
          50: "#FBF3EE",
          100: "#F6E1D5",
          200: "#EDC3AB",
          300: "#E0A37C",
          400: "#D97757",
          500: "#C75E3D",
          600: "#A84A2E",
          700: "#823921",
        },
        // 鼠尾草绿 - 强调色，代表营养健康
        sage: {
          50: "#F2F6EF",
          100: "#E0EAD9",
          200: "#C2D4B5",
          300: "#A0BD8C",
          400: "#7C9A6E",
          500: "#608052",
          600: "#4A6640",
          700: "#384D32",
        },
        // 奶油米白 - 背景色
        cream: {
          50: "#FEFCF8",
          100: "#FBF7F0",
          200: "#F5EEE2",
          300: "#EDE2CF",
        },
        // 暖黄 - 点缀
        honey: {
          400: "#E8B84B",
          500: "#D9A233",
        },
        ink: {
          900: "#3D2E25",
          700: "#5C4639",
          500: "#8A7468",
          300: "#BFAEA2",
        },
      },
      fontFamily: {
        serif: ['"Noto Serif SC"', '"Songti SC"', 'serif'],
        sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', '"Noto Sans SC"', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      boxShadow: {
        'soft': '0 4px 20px -4px rgba(130, 74, 46, 0.12)',
        'soft-lg': '0 10px 40px -8px rgba(130, 74, 46, 0.18)',
        'inner-soft': 'inset 0 1px 3px rgba(130, 74, 46, 0.06)',
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 0.5 0 0 0 0 0.4 0 0 0 0 0.3 0 0 0 0.06 0'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pop': {
          '0%': { transform: 'scale(0.96)' },
          '60%': { transform: 'scale(1.02)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out both',
        'pop': 'pop 0.3s ease-out both',
      },
    },
  },
  plugins: [],
};
