/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFCF7',
          100: '#FAF7F0',
          200: '#F4EFE6',
          300: '#ECE3D4',
        },
        rosepastel: {
          50: '#FDF6F7',
          100: '#FCECEF',
          200: '#F7D7DD',
          300: '#EFAEB9',
          400: '#DF7D8E',
          500: '#CD566A',
        },
        vino: {
          700: '#7A2234',
          800: '#5C1725',
          900: '#420F19',
        },
        dorado: {
          300: '#F5E296',
          400: '#E8CA65',
          500: '#D4AF37',
          600: '#B59124',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        handwriting: ['"Caveat"', '"Dancing Script"', 'cursive'],
      },
      boxShadow: {
        'romantic': '0 10px 30px -5px rgba(122, 34, 52, 0.08), 0 4px 12px -2px rgba(212, 175, 55, 0.08)',
        'romantic-hover': '0 20px 40px -8px rgba(122, 34, 52, 0.16), 0 8px 20px -3px rgba(212, 175, 55, 0.2)',
      }
    },
  },
  plugins: [],
}
