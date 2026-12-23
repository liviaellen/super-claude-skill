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

try {
  if (!fs.statSync(target).isDirectory()) throw new Error("Target must be a directory");
  let copied = 0;
  let skipped = 0;
  for (const rel of files) {
    if (blocked(rel)) {
      console.log(`SKIP ${rel} (existing or unsafe path)`);
      skipped++;
      continue;
    }
    console.log(`${dryRun ? "WOULD COPY" : "COPY"} ${rel}`);
    if (!dryRun) {
      const dest = path.join(target, rel);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.copyFileSync(path.join(ROOT, rel), dest, fs.constants.COPYFILE_EXCL);
    }
    copied++;
  }
  console.log(`${dryRun ? "Would copy" : "Copied"} ${copied}; skipped ${skipped}. Target: ${target}`);
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exit(1);
}
