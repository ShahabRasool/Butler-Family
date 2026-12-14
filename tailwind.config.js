/** Tailwind build config for Butler Family Dental.
 *  Rebuild after editing index.html:
 *  npx tailwindcss@3 -c tailwind.config.js -i css/input.css -o css/tailwind.css --minify
 */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        ink:   '#0f2233',
        brand: '#549bc2',
        deep:  '#2f6f95',
        ice:   '#9fd0ea',
        sky:   '#e6f1f7',
        mist:  '#f3f8fb',
        cream: '#faf7f1',
        mint:  '#cfe9dd',
        sand:  '#efe6d6'
      },
      fontFamily: {
        sans:  ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'serif']
      }
    }
  }
};
