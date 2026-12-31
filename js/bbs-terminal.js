(() => {
  const output = document.getElementById("wopr-output");
  const form = document.getElementById("wopr-form");
  const input = document.getElementById("wopr-input");
  const quickButtons = document.querySelectorAll("[data-wopr-cmd]");
  const crtToggle = document.getElementById("toggle-crt");
  const netscapeToggle = document.getElementById("toggle-800");

  const CHOMPY_ASCII = [
    "        .-._   _ _ _ _ _ _ _ _",
    " .-''-.__.-'00  '-' ' ' ' ' ' ' '-.",
    "'.___ '    .   .--_'-' '-' '-' _'-' '._",
    " V: V 'vv-'   '_   '.       .'  _..' '.'.",
    "   '=.____.=_.--'   :_.__.__:_   '.   : :",
    "           (((____.-'        '-.  /   : :",
    "       THE GOLDEN AGE OF CHOMPY ((___/ /",
    "             SUNSHINECTF 2027   '-----'",
  ].join("\n");

  const COMMANDS = {
    HELP: [
      "AVAILABLE COMMANDS:",
      "  HELP      - DISPLAY THIS DIRECTORY",
      "  GAMES     - LIST AUTHORIZED CTF CATEGORIES",
      "  DATE      - CHECK 2027 EVENT SCHEDULE STATUS",
      "  CHOMPY    - RENDER CHOMPY.ANS",
      "  RULES     - FLAG FORMAT & SCOPE DIRECTIVES",
      "  DISCORD   - OPEN COMMS CHANNEL INFO",
      "  DEFCON    - CHECK READINESS CONDITION",
      "  NETSCAPE  - TOGGLE 800x600 NAVIGATOR FRAME",
      "  CLEAR     - CLEAR TERMINAL BUFFER",
    ].join("\n"),
    GAMES: [
      "AUTHORIZED COMPETITION MODULES:",
      "  [01] WEB                  - READY",
      "  [02] PWN (BINARY EXPLOIT) - READY",
      "  [03] REVERSE ENGINEERING  - READY",
      "  [04] FORENSICS            - READY",
      "  [05] MISC                 - READY",
      "  [06] GLOBAL THERMONUCLEAR CTF - STANDBY (DATE TBA)",
    ].join("\n"),
    DATE: [
      "SCHEDULE TELEMETRY:",
      "  EVENT : SUNSHINECTF 2027 (THE GOLDEN AGE OF CHOMPY)",
      "  DATES : TBA, 2027 (CLASSIFIED / UNDER WRAPS)",
      "  TIME  : 14:00 UTC KICKOFF -> 48 HOURS ONLINE",
      "  VENUE : BSIDES ORLANDO @ FULL SAIL UNIVERSITY + WORLDWIDE",
    ].join("\n"),
    WHEN: "DATES ARE CURRENTLY TBA, 2027. JOIN DISCORD FOR LIVE ANNOUNCEMENTS.",
    CHOMPY: CHOMPY_ASCII,
    RULES: [
      "MISSION DIRECTIVES:",
      "  FLAG FORMAT : sun{stuffs}",
      "  IN SCOPE    : *.sunshinectf.games ONLY",
      "  TEAMS       : ONE REGISTERED TEAM PER PLAYER",
      "  FULL RULES  : https://2027.sunshinectf.org/rules",
    ].join("\n"),
    FLAG: "NICE TRY, PROFESSOR. REAL FLAGS FOLLOW sun{stuffs} ON *.sunshinectf.games.",
    DISCORD: "COMMS RELAY ONLINE: /discord.html  |  TWITTER: @SunshineCTF (#SunshineCTF)",
    DEFCON: "CURRENT READINESS: DEFCON 5 (PEACETIME PREP). ESCALATING ON TBA, 2027.",
    JOSHUA: "GREETINGS PROFESSOR FALKEN. HOW ABOUT A NICE GAME OF SUNSHINECTF 2027?",
    "GLOBAL THERMONUCLEAR WAR": "A STRANGE GAME. THE ONLY WINNING MOVE IS TO CAPTURE THE FLAG.",
    GTW: "A STRANGE GAME. THE ONLY WINNING MOVE IS TO CAPTURE THE FLAG.",
    WAR: "A STRANGE GAME. THE ONLY WINNING MOVE IS TO CAPTURE THE FLAG.",
    WHOAMI: "GUEST_CALLER@SUNSHINE-BBS // HOSTED BY HACK@UCF",
    LS: "CHOMPY.GIF  BRIEFING.TXT  BSIDES27.NFO  RULES.DOC  WOPR.EXE",
    DIR: "VOLUME IN DRIVE C IS CHOMPY2027\nCHOMPY   GIF   56,145\nBRIEFING TXT    4,096\nWOPR     EXE   65,536",
  };

  function appendLine(text, cls) {
    if (!output) return;
    const line = document.createElement("div");
    if (cls) line.className = cls;
    line.textContent = text;
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
  }

  function runCommand(raw) {
    const cleaned = raw.trim();
    if (!cleaned) return;
    const key = cleaned.toUpperCase();
    appendLine(`CHOMPY> ${cleaned}`, "wopr-echo");

    if (key === "CLEAR" || key === "CLS") {
      output.textContent = "";
      appendLine("TERMINAL BUFFER CLEARED. TYPE 'HELP' FOR COMMANDS.", "wopr-sys");
      return;
    }

    if (key === "NETSCAPE" || key === "800X600") {
      toggleNetscapeMode();
      const active = document.body.classList.contains("netscape-800");
      appendLine(
        active
          ? "NETSCAPE NAVIGATOR 800x600 FRAME ENGAGED. CHOMPY APPROVES."
          : "RETURNED TO FULL-WIDTH CRT VIEWPORT.",
        "wopr-gold"
      );
      return;
    }

    const reply = COMMANDS[key];
    if (reply) {
      appendLine(reply, key === "CHOMPY" ? "wopr-ascii" : "wopr-resp");
    } else {
      appendLine(
        `SYNTAX ERROR: UNKNOWN COMMAND '${key}'. TYPE 'HELP' FOR DIRECTORY.`,
        "wopr-err"
      );
    }
  }

  const history = [];
  let historyIdx = -1;

  if (form && input) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = input.value;
      if (val.trim()) {
        history.push(val.trim());
        historyIdx = history.length;
      }
      runCommand(val);
      input.value = "";
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp" && history.length) {
        e.preventDefault();
        historyIdx = Math.max(0, historyIdx - 1);
        input.value = history[historyIdx];
      } else if (e.key === "ArrowDown" && history.length) {
        e.preventDefault();
        historyIdx = Math.min(history.length, historyIdx + 1);
        input.value = history[historyIdx] || "";
      }
    });
  }

  quickButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cmd = btn.getAttribute("data-wopr-cmd") || "";
      runCommand(cmd);
    });
  });

  function setCrtEnabled(enabled) {
    document.body.classList.toggle("crt-off", !enabled);
    if (crtToggle) {
      crtToggle.setAttribute("aria-pressed", String(enabled));
      crtToggle.textContent = enabled ? "CRT: ON" : "CRT: OFF";
    }
  }

  function toggleNetscapeMode() {
    const enabled = !document.body.classList.contains("netscape-800");
    document.body.classList.toggle("netscape-800", enabled);
    if (netscapeToggle) {
      netscapeToggle.setAttribute("aria-pressed", String(enabled));
      netscapeToggle.textContent = enabled ? "800×600: ON" : "800×600";
    }
  }

  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setCrtEnabled(false);
  }

  if (crtToggle) {
    crtToggle.addEventListener("click", () => {
      setCrtEnabled(document.body.classList.contains("crt-off"));
    });
  }

  if (netscapeToggle) {
    netscapeToggle.addEventListener("click", toggleNetscapeMode);
  }
})();
