import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { globSync } from 'glob';
import 'should';
import hljs from 'highlight.js/lib/core';
import fid from '../dist/fid.es.js';

hljs.registerLanguage('fid', fid);

const here = path.dirname(fileURLToPath(import.meta.url));
const expects = globSync(path.join(here, 'markup/fid/*.expect.txt'));

describe('fid', () => {
  expects.forEach((filename) => {
    const name = path.basename(filename, '.expect.txt');
    const skipped = name.endsWith('.skip');
    const run = skipped ? it.skip : it;
    run(`should markup ${name}`, () => {
      const source = fs.readFileSync(filename.replace(/\.expect/, ''), 'utf8');
      const expected = fs.readFileSync(filename, 'utf8');
      hljs.highlight(source, { language: 'fid' }).value.trim()
        .should.equal(expected.trim());
    });
  });
});
