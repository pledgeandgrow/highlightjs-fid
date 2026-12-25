import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const hljsVersion = require('highlight.js/package.json').version;
const banner = `/*! \`fid\` grammar built and tested with Highlight.js ${hljsVersion} */\n`;

export default {
  input: 'src/languages/fid.js',
  output: [
    {
      file: 'dist/fid.es.js',
      format: 'es',
      banner
    },
    {
      file: 'dist/fid.cjs',
      format: 'cjs',
      exports: 'default',
      banner
    },
    {
      file: 'dist/fid.js',
      format: 'iife',
      name: 'hljsFid',
      banner,
      footer: 'hljs.registerLanguage("fid", hljsFid);'
    }
  ]
};
