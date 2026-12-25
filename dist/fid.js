/*! `fid` grammar built and tested with Highlight.js 11.12.0 */

var hljsFid = (function () {
  'use strict';

  /*
  Grammar: Fid (Fides)
  Description: Fides is a self-hosted systems programming language with
    ownership, borrow checking, effects and capability-based sandboxing.
    It compiles itself and emits native PE/ELF/WASM executables with no C
    toolchain.
  Author: Mehdi Berel <mehdi-berel@users.noreply.github.com>
  Website: https://github.com/pledgeandgrow/fid
  Category: system
  */

  function fid(hljs) {
    hljs.regex;

    const KEYWORDS = {
      keyword:
        'as async await backward break cap comptime const continue defer do fn ' +
        'dyn else ensure enum extern for given grad guard handle if impl in ' +
        'interrupt is kernel layer loop match model module move mut on ' +
        'persist pub query region resume return sandbox select spawn state ' +
        'static struct system try txn type unsafe use val var void where ' +
        'while with yield',
      built_in:
        'true false i8 i16 i32 i64 i128 isize u8 u16 u32 u64 u128 usize ' +
        'f32 f64 bool str void print println print_int print_float print_str ' +
        'assert assert_eq',
    };

    const NUMBER = {
      scope: 'number',
      relevance: 0,
      match:
        /\b(?:0b[01_]+|0o[0-7_]+|0x[\da-fA-F_]+(?:\.[\da-fA-F_pP+-]*)?|(?:\d[\d_]*(?:\.[\d_]*)?|\.\d[\d_]*)(?:[eE][+-]?\d+)?)\b/
    };

    const KEYWORD_LIST =
      'as|async|await|backward|break|cap|fn|comptime|const|continue|defer|do|' +
      'dyn|else|ensure|enum|extern|for|given|grad|guard|handle|if|impl|in|' +
      'interrupt|is|kernel|layer|loop|match|model|module|move|mut|on|' +
      'persist|pub|query|region|resume|return|sandbox|select|spawn|state|' +
      'static|struct|system|try|txn|type|unsafe|use|val|var|void|where|' +
      'while|with|yield';
    const BUILTIN_LIST =
      'true|false|i8|i16|i32|i64|i128|isize|u8|u16|u32|u64|u128|usize|' +
      'f32|f64|bool|str|void|print|println|print_int|print_float|print_str|' +
      'assert|assert_eq';

    const FSTRING_PLACEHOLDER = {
      scope: 'subst',
      begin: /\{/, end: /\}/,
      contains: [
        { scope: 'keyword', match: new RegExp('\\b(?:' + KEYWORD_LIST + ')\\b') },
        { scope: 'built_in', match: new RegExp('\\b(?:' + BUILTIN_LIST + ')\\b') },
        NUMBER,
        hljs.APOS_STRING_MODE,
        hljs.QUOTE_STRING_MODE,
        { scope: 'punctuation', match: /:/ },
        hljs.C_BLOCK_COMMENT_MODE,
        hljs.C_LINE_COMMENT_MODE
      ]
    };

    const FSTRING = {
      scope: 'string',
      begin: /f"/, end: /"/,
      contains: [
        hljs.BACKSLASH_ESCAPE,
        FSTRING_PLACEHOLDER
      ]
    };

    const RAW_STRING = {
      scope: 'string',
      begin: /r#*"/, end: /"#*/
    };

    const CHAR = {
      scope: 'string',
      match: /'(?:\\.|[^'\\\n])'/
    };

    const ANNOTATION = {
      scope: 'meta',
      begin: /@/, end: /\s|(?=\n)/,
      contains: [
        { scope: 'keyword', match: /\b[a-zA-Z_]\w*/ },
        { scope: 'number', match: /\d+/ },
        { scope: 'punctuation', match: /[(),]/ }
      ]
    };

    return {
      name: 'Fid',
      aliases: ['fides', 'fid-lang'],
      keywords: KEYWORDS,
      illegal: /\$\{/,
      contains: [
        hljs.C_LINE_COMMENT_MODE,
        hljs.C_BLOCK_COMMENT_MODE,
        FSTRING,
        RAW_STRING,
        CHAR,
        {
          // lifetime parameters: 'a, 'static
          scope: 'type',
          match: /'[a-zA-Z_]\w*/
        },
        hljs.QUOTE_STRING_MODE,
        NUMBER,
        ANNOTATION,
        {
          // lifetime parameters: 'a, 'static
          scope: 'type',
          match: /'[a-zA-Z_]\w*/
        },
        {
          // module paths and scoped names: use compiler::ir; Vec::new
          scope: 'title.class',
          match: /\b[A-Z][\w]*(?:::[A-Z]?\w+)*/
        },
        {
          // effect/capability lists: { IO, FS, Net }
          scope: 'meta',
          begin: /\bwith\s*\{/, end: /\}/,
          contains: [
            { scope: 'keyword', match: /\b[A-Z][A-Z_]*\b/ }
          ]
        },
        {
          scope: 'operator',
          match:
            /->|=>|==|!=|<=|>=|&&|\|\||<<|>>|\+=|-=|\*=|\/=|%=|&=|\|=|\^=|\.\.=|\.\.|::|[+\-*/%&|^!~<>=]/
        },
        {
          scope: 'punctuation',
          match: /[{}[\];(),.:]/
        }
      ]
    };
  }

  return fid;

})();
hljs.registerLanguage("fid", hljsFid);
