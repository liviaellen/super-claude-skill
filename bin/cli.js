#!/usr/bin/env node
// Copy missing kit files into a project (or skills into ~/.claude). Never overwrites.
const fs = require("fs");
const os = require("os");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const USAGE = `Usage: super-claude-skill [target-dir] [--dry-run] [--global]

  target-dir  project to install into (default: current directory)
  --dry-run   show what would be copied
  --global    install only the skills into ~/.claude/skills`;

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  console.log(USAGE);
  process.exit(0);
}
const flags = args.filter((a) => a.startsWith("-"));
const dirs = args.filter((a) => !a.startsWith("-"));
const unknown = flags.filter((f) => f !== "--dry-run" && f !== "--global");
const dryRun = flags.includes("--dry-run");
const global_ = flags.includes("--global");
if (unknown.length || dirs.length > 1 || (global_ && dirs.length)) {
  console.error(USAGE);
  process.exit(1);
}

const list = (dir) =>
  fs.readdirSync(path.join(ROOT, dir), { recursive: true })
    .map((f) => path.join(dir, f))
    .filter((f) => f.endsWith(".md"))
    .sort();
const skills = list(path.join(".claude", "skills"));
const files = global_ ? skills : [...skills, ...list("docs"), ...list("routines"), "CLAUDE.md"];
const target = global_ ? os.homedir() : path.resolve(dirs[0] || ".");

const lstat = (p) => fs.lstatSync(p, { throwIfNoEntry: false });
// Skip existing files, and never write through a symlinked or non-directory parent.
const blocked = (rel) => {
  const parts = rel.split(path.sep);
  return parts.some((_, i) => {
    const s = lstat(path.join(target, ...parts.slice(0, i + 1)));
    return s && (i === parts.length - 1 || !s.isDirectory());
  });
};

// Colour only for a real terminal.
const tty = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (code) => (s) => (tty ? `\x1b[${code}m${s}\x1b[0m` : s);
const bold = paint(1), dim = paint(2), green = paint(32), yellow = paint(33), cyan = paint(36);

const BANNER = String.raw`
   ____  _   _ ____  _____ ____     ____ _        _   _   _ ____  _____
  / ___|| | | |  _ \| ____|  _ \   / ___| |      / \ | | | |  _ \| ____|
  \___ \| | | | |_) |  _| | |_) | | |   | |     / _ \| | | | | | |  _|
   ___) | |_| |  __/| |___|  _ <  | |___| |___ / ___ \ |_| | |_| | |___
  |____/ \___/|_|   |_____|_| \_\  \____|_____/_/   \_\___/|____/|_____|
`;

const blue = paint("38;5;39");
const welcome = () => {
  const rows = [
    ["⚡ Welcome to Super Claude Skill", bold],
    ["Use Claude Code like its creator."],
    ["by Livia Ellen · inspired by Boris Cherny's Claude Code thread", dim],
    ["A community project, not affiliated with Anthropic or Claude Code.", dim],
    [""],
    ["Six skills to help Claude Code plan, build, check and improve your work."],
  ];
  // Frame and banner need a wide window; narrow ones get plain lines.
  const wide = (process.stdout.columns || 80) >= 80;
  if (wide) {
    const inner = 76;
    const row = ([text, style = String, left]) => {
      const width = text.length + (text.startsWith("⚡") ? 1 : 0); // ⚡ is two columns wide
      const pad = left ?? Math.floor((inner - width) / 2);
      console.log(`  ${blue("│")}${" ".repeat(pad)}${style(text)}${" ".repeat(inner - pad - width)}${blue("│")}`);
    };
    console.log(`\n  ${blue(`╭${"─".repeat(inner)}╮`)}`);
    const shades = [51, 45, 39, 33, 27].map((n) => paint(`38;5;${n}`));
    row([""]);
    BANNER.split("\n").filter((l) => l.trim()).forEach((l, i) => row([l, shades[i], 2]));
    [[""], ...rows, [""]].forEach(row);
    console.log(`  ${blue(`╰${"─".repeat(inner)}╯`)}`);
  } else {
    console.log("");
    rows.forEach(([text, style = String]) => console.log(`  ${style(text)}`));
  }
  console.log(`\n  ${dryRun ? "Previewing" : "Installing into"} ${bold(target)}\n`);
};

const heading = (title) =>
  console.log(`\n  ${blue("──")} ${bold(title)} ${blue("─".repeat(Math.max(2, 73 - title.length)))}\n`);

// The six skills, each with an example to paste into Claude Code.
const EXAMPLES = [
  ["/super-claude", "Own a task from discovery to verified outcome.",
    "Improve checkout reliability.", "Fix the root cause and verify the full purchase flow."],
  ["/verify", "Run real tests and runtime checks.",
    "Run relevant tests and confirm signup,", "login and error states work end-to-end."],
  ["/maintain", "Fix one scoped maintenance issue using evidence.",
    "Investigate flaky CI tests, fix the", "root cause and preserve test coverage."],
  ["/review-changes", "Inspect correctness, security, regressions and tests.",
    "Review this PR for regressions", "and security risks. Flag bugs and missing tests."],
  ["/optimize", "Profile, improve and measure performance.",
    "Profile the checkout API, reduce", "p95 latency and compare benchmarks."],
  ["/explain-system", "Explain architecture with diagrams and tradeoffs.",
    "Trace authentication, draw an", "architecture diagram and explain design tradeoffs."],
];

const nextSteps = () => {
  const cd = global_ ? "cd your-project" : target === process.cwd() ? "" : `cd ${target}`;
  heading("Start here");
  console.log(`    ${dim("1.")} ${cd ? `${green(cd)}\n    ${dim("2.")} ` : ""}${green("claude")}
    ${dim(cd ? "3." : "2.")} type ${cyan("/super-claude")} and say what you want done`);
  heading("Your six skills");
  console.log(`    ${["Discover", "Implement", "Review", "Verify"].map((w) => `[${w}]`).join(blue(" --> "))}\n`);
  for (const [name, what, first, rest] of EXAMPLES) {
    console.log(`    ${cyan(bold(name))}\n    ${what}\n`);
    console.log(`    ${blue(">")} ${dim(`${name} ${first}`)}\n    ${blue(">")} ${dim(rest)}\n`);
  }
  heading("Next");
  if (!global_) console.log("    Tip: fill in docs/VERIFICATION.md so /verify knows your test commands.\n");
  console.log(`    ${dim("Ideas or fixes? Contribute on GitHub:")} https://github.com/liviaellen/super-claude-skill`);
  console.log(`    ${dim("Inspired by Boris Cherny's 12 Claude Code tips.")}\n`);
};

try {
  if (!fs.statSync(target).isDirectory()) throw new Error("Target must be a directory");
  welcome();
  if (!global_ && !lstat(path.join(target, ".git"))) {
    console.log(yellow("  Note: this folder is not a git repository root. Is it the project you meant?\n"));
  }
  const added = [];
  let copied = 0;
  let skipped = 0;
  for (const rel of files) {
    if (blocked(rel)) {
      if (dryRun) console.log(dim(`  - kept yours: ${rel}`));
      skipped++;
      continue;
    }
    if (dryRun) console.log(`  ${green("○")} ${rel}`);
    else added.push(rel);
    if (!dryRun) {
      const dest = path.join(target, rel);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.copyFileSync(path.join(ROOT, rel), dest, fs.constants.COPYFILE_EXCL);
    }
    copied++;
  }
  const count = (test) => added.filter(test).length;
  for (const [n, label] of [
    [count((f) => f.startsWith(".claude")), "skills in .claude/skills/"],
    [count((f) => f.startsWith("docs")), "project notes in docs/"],
    [count((f) => f.startsWith("routines")), "routine prompts in routines/"],
    [count((f) => f === "CLAUDE.md"), "CLAUDE.md"],
  ]) if (n) console.log(`  ${green("✓")} ${label === "CLAUDE.md" ? label : `${n} ${label}`}`);
  console.log(`\n  ${bold(`${dryRun ? "Would add" : "Added"} ${copied} files`)}${skipped ? `, kept ${skipped} of yours` : ""}.`);
  if (dryRun) console.log(dim("  Nothing was written. Run again without --dry-run to install."));
  else nextSteps();
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exit(1);
}
