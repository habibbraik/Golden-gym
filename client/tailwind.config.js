/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        custom: ['CustomFont'],
         // Replace 'sans-serif' with a fallback font if desired
         custom1: ['CustomFont1'],
        // Replace 'sans-serif' with a fallback font if desired
        custom2: ['CustomFont2'],
        // Replace 'sans-serif' with a fallback font if desired
        custom3: ['CustomFont3'],
       // Replace 'sans-serif' with a fallback font if desired
      },

      fontSize: {
        'xs': '0.75rem',
        'sm': '0.875rem',
        'base': '1rem',
        'lg': '1.125rem',
        'xl': '1.25rem',
        '2xl': '1.5rem',
        '3xl': '1.875rem',
        '4xl': '2.25rem',
        '5xl': '3rem',
        '6xl': '4rem',
      },
      screens: {
        'xs': '480px', // Define the xs breakpoint
        '3xl': '1736px',
      },
    },
    fontFamily: {
      sans: ['Poppins', 'sans-serif'],
    },
    container: {
      center: true,
      padding: {
        DEFAULT: '0.5rem',

        // md: '1rem',
        lg: '2rem',

      },
        screens: {
          sm: '100%',
          lg: '1128px',
        },
    },

    // transition={{ duration: 0.5 }} className='z-10 relative container flex flex-col justify-center items-center text-center lg:text-start lg:items-start h-[calc(100vh-60px)] lg:h-screen'>
    //
  },

  plugins: [require("@tailwindcss/typography"), require("daisyui")],

}