import { refractor } from "refractor/all";
import type { Syntax } from "refractor";

const omi: Syntax = (prism) => {
  prism.languages.omi = {
    comment: [
      { pattern: /\/\{[\s\S]*?\}\//, greedy: true },
      { pattern: /\/\/.*/, greedy: true },
    ],
    string: {
      pattern: /"(?:\\.|[^"\\])*"/,
      greedy: true,
      inside: {
        interpolation: {
          pattern: /~(?:[a-zA-Z_]\w*|\([^)\r\n]*\))/,
          alias: "variable",
        },
      },
    },
    directive: {
      pattern: /@\s*(?:import|off|set|use)\b/,
      alias: "keyword",
    },
    keyword: /\b(?:after|after_each|as|async|await|before|before_each|break|case|catch|const|continue|defer|elif|else|end|enum|expect|final|for|func|if|import|match|return|set|skip|step|suite|test|throw|to|trait|try|type|use|var|while)\b/,
    "class-name": /\b(?:array|bool|call|dict|every|float|future|int|pylib|string|void)\b/,
    boolean: /\b(?:false|true)\b/,
    constant: /\bnull\b/,
    number: /\b\d+(?:\.\d+)?\b/,
    function: /\b[a-zA-Z_]\w*(?=\s*\()/,
    operator: /\b(?:and|in|is|isnt|or)\b|->|\?\?|[=!<>]=|[-+*/%]=|\+\+|--|[-+*/%^!=<>?]/,
    punctuation: /[()[\]{},.:;]/,
  };
};

omi.displayName = "omi";
refractor.register(omi);
