// This config enables custom PostCSS plugins like `postcss-nested` for Sass-style nesting in Tailwind CSS v4
import tailwind from '@tailwindcss/postcss';
import autoprefixer from 'autoprefixer';
import postcssNested from 'postcss-nested';

export default {
  plugins: [
    tailwind(),
    autoprefixer(),
    postcssNested(),
  ],
};