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

const welcome = () => console.log(`
  ${bold("⚡ Welcome to Super Claude Skill")}
  ${dim("by Livia Ellen · inspired by Boris Cherny's Claude Code thread")}

  ${dryRun ? "Previewing" : "Installing into"} ${bold(target)}
`);

const nextSteps = () => console.log(`
  ${bold("Try these in Claude Code")}${global_ ? "" : dim("  (open it in the folder above)")}

    ${cyan("/super-claude")} Add password reset and verify the whole flow
    ${cyan("/verify")} Prove the last change works end to end
    ${cyan("/review-changes")} Check my diff for bugs and security issues
    ${cyan("/optimize")} Get CI under 5 minutes. Keep going until it does
    ${cyan("/explain-system")} Show me how a request flows through this app
    ${cyan("/maintain")} Find our flaky tests and fix the root cause
${global_ ? "" : `
  Next: fill in the placeholders in docs/VERIFICATION.md so /verify knows your commands.
`}
  ${dim("Enjoying it? Buy me a coffee:")} https://ko-fi.com/liviaellen
`);

try {
  if (!fs.statSync(target).isDirectory()) throw new Error("Target must be a directory");
  welcome();
  if (!global_ && !lstat(path.join(target, ".git"))) {
    console.log(yellow("  Note: this folder is not a git repository root. Is it the project you meant?\n"));
  }
  let copied = 0;
  let skipped = 0;
  for (const rel of files) {
    if (blocked(rel)) {
      console.log(dim(`  - kept yours: ${rel}`));
      skipped++;
      continue;
    }
    console.log(`  ${green(dryRun ? "○" : "✓")} ${rel}`);
    if (!dryRun) {
      const dest = path.join(target, rel);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.copyFileSync(path.join(ROOT, rel), dest, fs.constants.COPYFILE_EXCL);
    }
    copied++;
  }
  console.log(`\n  ${bold(`${dryRun ? "Would add" : "Added"} ${copied} files`)}${skipped ? `, kept ${skipped} of yours` : ""}.`);
  if (dryRun) console.log(dim("  Nothing was written. Run again without --dry-run to install."));
  else nextSteps();
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exit(1);
}
