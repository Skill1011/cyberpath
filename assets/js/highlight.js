/* ============================================================
   CyberPath — highlight.js
   A small, dependency-free tokenizer for bash, http, sql, js,
   python. No library. Emits <span class="tok-*"> spans.
   Usage: mark up code as <pre><code data-lang="bash">…</code></pre>
   and this auto-highlights on load. Manual: CyberHighlight.run(el).
   ============================================================ */
(function (global) {
  "use strict";

  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  // Each rule: [cssClass|null, stickyRegExp]. Order = priority.
  var GRAMMARS = {
    bash: [
      ["tok-comment", /#[^\n]*/y],
      ["tok-string", /"(?:\\.|[^"\\])*"|'(?:[^'\\]|\\.)*'/y],
      ["tok-prompt", /(?:^|\n)\s*[\$#](?= )/y],
      ["tok-keyword", /\b(?:if|then|else|elif|fi|for|while|do|done|case|esac|function|in|return|export|local|sudo|source)\b/y],
      ["tok-func", /\b(?:ls|cd|cat|pwd|grep|find|whoami|id|ps|netstat|nmap|dig|curl|wget|chmod|chown|echo|awk|sed|ssh|scp|ip|ping|ss|host|nslookup|systemctl|apt|useradd)\b/y],
      ["tok-flag", /(?:^|[ =])(--?[A-Za-z][\w-]*)/y],
      ["tok-var", /\$\{?\w+\}?/y],
      ["tok-number", /\b\d+(?:\.\d+)?\b/y],
      ["tok-op", /[|&;>()<]/y]
    ],
    http: [
      ["tok-keyword", /^(?:GET|POST|PUT|DELETE|PATCH|HEAD|OPTIONS|TRACE|CONNECT)(?= )/y],
      ["tok-func", /\bHTTP\/\d(?:\.\d)?\b/y],
      ["tok-number", /\b[1-5]\d\d\b/y],
      ["tok-key", /^[A-Za-z][A-Za-z0-9-]*(?=:)/my],
      ["tok-string", /(?:^|\n)\s*\{[\s\S]*\}\s*$/y],
      ["tok-op", /[:/?&=]/y]
    ],
    sql: [
      ["tok-comment", /--[^\n]*|\/\*[\s\S]*?\*\//y],
      ["tok-string", /'(?:[^'\\]|\\.|'')*'/y],
      ["tok-keyword", /\b(?:SELECT|FROM|WHERE|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|DROP|ALTER|JOIN|LEFT|RIGHT|INNER|OUTER|ON|AND|OR|NOT|NULL|LIKE|ORDER|BY|GROUP|HAVING|LIMIT|UNION|AS|IN|IS|PRIMARY|KEY|FOREIGN|REFERENCES|INDEX|DISTINCT)\b/iy],
      ["tok-number", /\b\d+(?:\.\d+)?\b/y],
      ["tok-op", /[=<>!]+|[*,();.]/y]
    ],
    js: [
      ["tok-comment", /\/\/[^\n]*|\/\*[\s\S]*?\*\//y],
      ["tok-string", /`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/y],
      ["tok-keyword", /\b(?:const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|new|class|extends|super|this|typeof|instanceof|await|async|try|catch|finally|throw|import|export|from|default|of|in|null|undefined|true|false)\b/y],
      ["tok-func", /\b[A-Za-z_$][\w$]*(?=\s*\()/y],
      ["tok-number", /\b0[xX][0-9a-fA-F]+\b|\b\d+(?:\.\d+)?\b/y],
      ["tok-op", /[=+\-*/%<>!&|?.:]+|[{}()[\];,]/y]
    ],
    python: [
      ["tok-comment", /#[^\n]*/y],
      ["tok-string", /(?:[rbf]{0,2})(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/y],
      ["tok-keyword", /\b(?:def|class|return|if|elif|else|for|while|break|continue|import|from|as|with|try|except|finally|raise|pass|lambda|yield|global|nonlocal|and|or|not|in|is|None|True|False|async|await)\b/y],
      ["tok-func", /\b[A-Za-z_]\w*(?=\s*\()/y],
      ["tok-number", /\b0[xX][0-9a-fA-F]+\b|\b\d+(?:\.\d+)?\b/y],
      ["tok-op", /[=+\-*/%<>!&|@:]+|[{}()[\];,.]/y]
    ]
  };
  GRAMMARS.shell = GRAMMARS.bash;
  GRAMMARS.py = GRAMMARS.python;
  GRAMMARS.javascript = GRAMMARS.js;

  function highlight(code, lang) {
    var rules = GRAMMARS[lang];
    if (!rules) return esc(code);
    var out = "", i = 0, n = code.length;
    while (i < n) {
      var matched = false;
      for (var r = 0; r < rules.length; r++) {
        var cls = rules[r][0], re = rules[r][1];
        re.lastIndex = i;
        var m = re.exec(code);
        if (m && m.index === i && m[0].length > 0) {
          // some rules capture a sub-group (e.g. bash flags after a space)
          if (cls === "tok-flag" && m[1]) {
            var pre = m[0].slice(0, m[0].length - m[1].length);
            out += esc(pre) + '<span class="' + cls + '">' + esc(m[1]) + "</span>";
          } else {
            out += '<span class="' + cls + '">' + esc(m[0]) + "</span>";
          }
          i += m[0].length;
          matched = true;
          break;
        }
      }
      if (!matched) { out += esc(code[i]); i++; }
    }
    return out;
  }

  function run(codeEl) {
    if (codeEl.dataset.hl === "done") return;
    var lang = codeEl.dataset.lang || "";
    var raw = codeEl.textContent.replace(/\n$/, "");
    codeEl.innerHTML = highlight(raw, lang);
    codeEl.dataset.hl = "done";
  }

  function init() {
    var blocks = document.querySelectorAll("pre > code[data-lang]");
    for (var i = 0; i < blocks.length; i++) run(blocks[i]);
  }

  global.CyberHighlight = { highlight: highlight, run: run, init: init };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else { init(); }
})(window);
