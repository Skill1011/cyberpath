/* ============================================================
   CyberPath — terminal.js
   A simulated shell for practice rooms. A virtual filesystem
   (nested object: dir = object, file = string), a built-in
   command set, plus room-defined command outputs. History with
   arrow keys, Tab completion, clear, help. Keyboard-operable,
   role="log". No real commands ever run — this is a mock.

   Mount:
     CyberTerminal.mount(el, {
       user:"analyst", host:"lab",
       fs: { home:{ analyst:{ "notes.txt":"…" } }, etc:{…} },
       start:"/home/analyst",
       commands: { nmap:"…canned…", dig:function(args,t){return "…";} },
       motd:"Willkommen. `help` zeigt die Befehle."
     });
   ============================================================ */
(function (global) {
  "use strict";

  function isDir(node) { return node && typeof node === "object"; }

  function Terminal(el, cfg) {
    this.el = el;
    this.user = cfg.user || "analyst";
    this.host = cfg.host || "lab";
    this.fs = cfg.fs || {};
    this.commands = cfg.commands || {};
    this.home = (cfg.start || "/home/" + this.user).split("/").filter(Boolean);
    this.cwd = this.home.slice();
    this.history = [];
    this.histIndex = -1;
    this.build(cfg.motd);
  }

  Terminal.prototype.promptStr = function () {
    var path = "/" + this.cwd.join("/");
    var home = "/" + this.home.join("/");
    if (path === home) path = "~"; else if (path.indexOf(home + "/") === 0) path = "~" + path.slice(home.length);
    return this.user + "@" + this.host + ":" + path + "$";
  };

  Terminal.prototype.build = function (motd) {
    var self = this;
    this.el.classList.add("terminal");
    this.el.innerHTML =
      '<div class="terminal__bar"><span class="terminal__dot"></span><span class="terminal__dot"></span><span class="terminal__dot"></span>' +
      '<span class="terminal__title">' + this.user + "@" + this.host + " · Übungs-Shell (Simulation)</span></div>" +
      '<div class="terminal__screen" role="log" aria-live="polite" aria-label="Terminal-Ausgabe" tabindex="0"></div>' +
      '<div class="terminal__input-row"><span class="terminal__prompt"></span>' +
      '<input class="terminal__input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal-Eingabe"></div>';
    this.screen = this.el.querySelector(".terminal__screen");
    this.promptEl = this.el.querySelector(".terminal__prompt");
    this.input = this.el.querySelector(".terminal__input");
    this.promptEl.textContent = this.promptStr();

    if (motd) this.print(motd, "is-muted");

    this.el.addEventListener("click", function (e) { if (window.getSelection().toString() === "") self.input.focus(); });
    this.input.addEventListener("keydown", function (e) { self.onKey(e); });
  };

  Terminal.prototype.print = function (text, cls) {
    var line = document.createElement("div");
    line.className = "term-line" + (cls ? " " + cls : "");
    line.textContent = text;
    this.screen.appendChild(line);
    this.screen.scrollTop = this.screen.scrollHeight;
    return line;
  };
  Terminal.prototype.printHTML = function (html) {
    var line = document.createElement("div");
    line.className = "term-line";
    line.innerHTML = html;
    this.screen.appendChild(line);
    this.screen.scrollTop = this.screen.scrollHeight;
  };

  Terminal.prototype.echoCommand = function (cmd) {
    var line = document.createElement("div");
    line.className = "term-line";
    var p = document.createElement("span"); p.className = "term-prompt"; p.textContent = this.promptStr() + " ";
    line.appendChild(p); line.appendChild(document.createTextNode(cmd));
    this.screen.appendChild(line);
  };

  /* ---- Path handling --------------------------------------- */
  Terminal.prototype.resolve = function (path) {
    var parts;
    if (!path || path === "~") return this.home.slice();
    if (path[0] === "~") return this.home.concat(path.slice(2).split("/").filter(Boolean));
    if (path[0] === "/") parts = path.split("/").filter(Boolean);
    else parts = this.cwd.concat(path.split("/").filter(Boolean));
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      if (parts[i] === ".") continue;
      else if (parts[i] === "..") out.pop();
      else out.push(parts[i]);
    }
    return out;
  };
  Terminal.prototype.nodeAt = function (parts) {
    var node = this.fs;
    for (var i = 0; i < parts.length; i++) {
      if (!isDir(node)) return undefined;
      node = node[parts[i]];
      if (node === undefined) return undefined;
    }
    return node;
  };

  /* ---- Built-in commands ----------------------------------- */
  Terminal.prototype.builtins = {
    help: function (args) {
      var base = ["ls", "cd", "cat", "pwd", "grep", "find", "whoami", "id", "ps", "netstat", "clear", "help"];
      var extra = Object.keys(this.commands);
      this.print("Verfügbare Befehle:");
      this.print("  " + base.join("  "));
      if (extra.length) this.print("  " + extra.join("  ") + "   (für diesen Room vorbereitet)");
      this.print("Pfeiltasten hoch/runter: Verlauf. Tab: Vervollständigung.", "is-muted");
    },
    pwd: function () { this.print("/" + this.cwd.join("/")); },
    whoami: function () { this.print(this.user); },
    id: function () { this.print("uid=1000(" + this.user + ") gid=1000(" + this.user + ") groups=1000(" + this.user + "),27(sudo)"); },
    clear: function () { this.screen.innerHTML = ""; },
    ls: function (args) {
      var opts = args.filter(function (a) { return a[0] === "-"; }).join("");
      var target = args.filter(function (a) { return a[0] !== "-"; })[0];
      var parts = target ? this.resolve(target) : this.cwd.slice();
      var node = this.nodeAt(parts);
      if (node === undefined) { this.print("ls: '" + (target || "") + "': Datei oder Verzeichnis nicht gefunden", "is-error"); return; }
      if (!isDir(node)) { this.print(target); return; }
      var keys = Object.keys(node).filter(function (k) { return opts.indexOf("a") > -1 || k[0] !== "."; }).sort();
      if (!keys.length) return;
      if (opts.indexOf("l") > -1) {
        var self = this;
        keys.forEach(function (k) {
          var d = isDir(node[k]);
          self.print((d ? "drwxr-xr-x" : "-rw-r--r--") + "  " + self.user + "  " + (d ? "4096" : String((node[k] || "").length).padStart(4, " ")) + "  " + k + (d ? "/" : ""));
        });
      } else {
        this.printHTML(keys.map(function (k) {
          return isDir(node[k]) ? '<span class="term-path">' + esc(k) + "/</span>" : esc(k);
        }).join("   "));
      }
    },
    cd: function (args) {
      var target = args[0] || "~";
      var parts = this.resolve(target);
      var node = this.nodeAt(parts);
      if (node === undefined) { this.print("cd: " + target + ": Verzeichnis nicht gefunden", "is-error"); return; }
      if (!isDir(node)) { this.print("cd: " + target + ": Kein Verzeichnis", "is-error"); return; }
      this.cwd = parts;
      this.promptEl.textContent = this.promptStr();
    },
    cat: function (args) {
      if (!args.length) { this.print("cat: Dateiname fehlt", "is-error"); return; }
      var self = this;
      args.filter(function (a) { return a[0] !== "-"; }).forEach(function (t) {
        var node = self.nodeAt(self.resolve(t));
        if (node === undefined) self.print("cat: " + t + ": Datei nicht gefunden", "is-error");
        else if (isDir(node)) self.print("cat: " + t + ": Ist ein Verzeichnis", "is-error");
        else String(node).split("\n").forEach(function (l) { self.print(l); });
      });
    },
    grep: function (args) {
      var flags = args.filter(function (a) { return a[0] === "-"; }).join("");
      var rest = args.filter(function (a) { return a[0] !== "-"; });
      var pattern = rest.shift();
      if (!pattern) { this.print("grep: Muster fehlt. Aufruf: grep MUSTER DATEI", "is-error"); return; }
      var ci = flags.indexOf("i") > -1;
      var self = this, found = false;
      var files = rest.length ? rest : null;
      var search = function (name, content) {
        String(content).split("\n").forEach(function (line) {
          var hay = ci ? line.toLowerCase() : line, needle = ci ? pattern.toLowerCase() : pattern;
          if (hay.indexOf(needle) > -1) {
            found = true;
            var out = files && files.length > 1 ? name + ":" + line : line;
            self.printHTML(esc(out).replace(esc(pattern), '<span class="term-prompt">' + esc(pattern) + "</span>"));
          }
        });
      };
      if (files) {
        files.forEach(function (f) {
          var node = self.nodeAt(self.resolve(f));
          if (node === undefined) self.print("grep: " + f + ": Datei nicht gefunden", "is-error");
          else if (isDir(node)) self.print("grep: " + f + ": Ist ein Verzeichnis", "is-error");
          else search(f, node);
        });
      } else { this.print("grep: bitte eine Datei angeben. Aufruf: grep MUSTER DATEI", "is-error"); }
      if (files && !found) {/* silent, like real grep */}
    },
    find: function (args) {
      var startArg = args.filter(function (a) { return a[0] !== "-"; })[0] || ".";
      var nameIdx = args.indexOf("-name");
      var pattern = nameIdx > -1 ? args[nameIdx + 1] : null;
      var start = this.resolve(startArg);
      var node = this.nodeAt(start);
      if (node === undefined) { this.print("find: '" + startArg + "': Pfad nicht gefunden", "is-error"); return; }
      var self = this;
      var re = pattern ? new RegExp("^" + pattern.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\?/g, ".") + "$") : null;
      (function walk(n, path) {
        var display = "/" + path.join("/"); if (display === "/") display = "/";
        var base = path[path.length - 1] || "/";
        if (!re || re.test(base)) self.print(display === "" ? "." : display);
        if (isDir(n)) Object.keys(n).forEach(function (k) { walk(n[k], path.concat(k)); });
      })(node, start);
    },
    ps: function () {
      var lines = this.commands.ps || ["  PID TTY          TIME CMD", " 1420 pts/0    00:00:00 bash", " 1987 pts/0    00:00:00 ps"];
      (Array.isArray(lines) ? lines : String(lines).split("\n")).forEach(this.print.bind(this));
    },
    netstat: function () {
      var lines = this.commands.netstat || [
        "Active Internet connections (only servers)",
        "Proto Recv-Q Send-Q Local Address           Foreign Address         State",
        "tcp        0      0 0.0.0.0:22              0.0.0.0:*               LISTEN",
        "tcp        0      0 127.0.0.1:631           0.0.0.0:*               LISTEN"
      ];
      (Array.isArray(lines) ? lines : String(lines).split("\n")).forEach(this.print.bind(this));
    }
  };

  /* ---- Execute --------------------------------------------- */
  Terminal.prototype.run = function (raw) {
    var cmd = raw.trim();
    this.echoCommand(cmd);
    if (cmd === "") return;
    this.history.push(cmd); this.histIndex = this.history.length;
    var argv = cmd.match(/(?:[^\s"']+|"[^"]*"|'[^']*')+/g).map(function (a) { return a.replace(/^["']|["']$/g, ""); });
    var name = argv.shift();

    if (this.builtins.hasOwnProperty(name)) { this.builtins[name].call(this, argv); return; }

    if (this.commands.hasOwnProperty(name)) {
      var out = this.commands[name];
      if (typeof out === "function") out = out.call(this, argv, this);
      if (out == null) return;
      (Array.isArray(out) ? out : String(out).split("\n")).forEach(this.print.bind(this));
      return;
    }

    // Unknown — always a helpful message, never an empty line.
    var guess = this.suggest(name);
    this.print(name + ": Befehl nicht gefunden." + (guess ? " Meintest du '" + guess + "'?" : " Tippe 'help' für die Befehlsliste."), "is-error");
  };

  Terminal.prototype.suggest = function (name) {
    var all = Object.keys(this.builtins).concat(Object.keys(this.commands));
    var best = null, bestD = 3;
    for (var i = 0; i < all.length; i++) { var d = lev(name, all[i]); if (d < bestD) { bestD = d; best = all[i]; } }
    return best;
  };

  /* ---- Keyboard: history + tab completion ------------------ */
  Terminal.prototype.onKey = function (e) {
    if (e.key === "Enter") {
      var v = this.input.value; this.input.value = ""; this.run(v);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (this.histIndex > 0) { this.histIndex--; this.input.value = this.history[this.histIndex] || ""; moveCaretEnd(this.input); }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (this.histIndex < this.history.length - 1) { this.histIndex++; this.input.value = this.history[this.histIndex] || ""; }
      else { this.histIndex = this.history.length; this.input.value = ""; }
    } else if (e.key === "Tab") {
      e.preventDefault(); this.complete();
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault(); this.screen.innerHTML = "";
    }
  };

  Terminal.prototype.complete = function () {
    var val = this.input.value;
    var parts = val.split(" ");
    var frag = parts[parts.length - 1];
    var pool;
    if (parts.length === 1) {
      pool = Object.keys(this.builtins).concat(Object.keys(this.commands));
    } else {
      var node = this.nodeAt(this.cwd);
      pool = isDir(node) ? Object.keys(node) : [];
    }
    var matches = pool.filter(function (k) { return k.indexOf(frag) === 0; });
    if (matches.length === 1) {
      parts[parts.length - 1] = matches[0];
      var node2 = parts.length > 1 ? this.nodeAt(this.resolve(matches[0])) : null;
      this.input.value = parts.join(" ") + (node2 && isDir(node2) ? "/" : parts.length === 1 ? " " : "");
    } else if (matches.length > 1) {
      this.echoCommand(val);
      this.printHTML(matches.map(esc).join("   "));
      // complete to common prefix
      var prefix = commonPrefix(matches);
      if (prefix.length > frag.length) { parts[parts.length - 1] = prefix; this.input.value = parts.join(" "); }
    }
  };

  Terminal.prototype.focus = function () { this.input.focus(); };

  /* ---- helpers --------------------------------------------- */
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function moveCaretEnd(input) { setTimeout(function () { input.selectionStart = input.selectionEnd = input.value.length; }, 0); }
  function commonPrefix(arr) {
    if (!arr.length) return "";
    var p = arr[0];
    for (var i = 1; i < arr.length; i++) { while (arr[i].indexOf(p) !== 0) p = p.slice(0, -1); }
    return p;
  }
  function lev(a, b) {
    var m = a.length, n = b.length, d = [];
    for (var i = 0; i <= m; i++) d[i] = [i];
    for (var j = 0; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }

  global.CyberTerminal = {
    mount: function (el, cfg) { if (typeof el === "string") el = document.querySelector(el); if (!el) return null; return new Terminal(el, cfg || {}); }
  };
})(window);
