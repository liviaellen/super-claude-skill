#!/usr/bin/env python3
"""Check kit structure and exercise the safe installer in a temporary directory."""
from contextlib import redirect_stdout
from io import StringIO
from pathlib import Path
import json
import re
import subprocess
import tempfile
from install import install

ROOT = Path(__file__).resolve().parents[1]
EXPECTED = {"super-claude", "verify", "maintain", "review-changes", "optimize", "explain-system"}

def check_cli():
    """Run the npx installer for real: install, preview and re-run."""
    def run(*args):
        return subprocess.run(["node", str(ROOT / "bin/cli.js"), *args], check=True, capture_output=True, text=True).stdout
    with tempfile.TemporaryDirectory() as temp:
        target = Path(temp)
        assert "Nothing was written" in run(temp, "--dry-run") and not (target / ".claude").exists()
        out = run(temp)
        assert "Welcome to Super Claude Skill" in out and "not affiliated with Anthropic" in out
        assert all(f"/{name}" in out for name in EXPECTED), "A skill is missing from the welcome screen"
        assert all((target / f".claude/skills/{name}/SKILL.md").is_file() for name in EXPECTED)
        assert "Added 0 files" in run(temp)
    with tempfile.TemporaryDirectory() as temp:
        target = Path(temp) / "my project"
        target.mkdir()
        assert f"cd '{target.resolve()}'" in run(str(target))

def check_installer():
    """Preview, install, re-run and refuse to follow symlinks."""
    with tempfile.TemporaryDirectory() as temp:
        target = Path(temp)
        (target / "CLAUDE.md").write_text("keep existing")
        n, s = install(target, dry_run=True)
        assert n > 0 and s == 1 and not (target / ".claude").exists()
        assert install(target) == (n, s)
        assert (target / "CLAUDE.md").read_text() == "keep existing"
        assert (target / ".claude/skills/super-claude/SKILL.md").is_file()
        assert install(target) == (0, n + s)
    with tempfile.TemporaryDirectory() as temp, tempfile.TemporaryDirectory() as outside:
        target = Path(temp)
        (target / ".claude").symlink_to(outside, target_is_directory=True)
        install(target)
        assert not list(Path(outside).iterdir()), "Installer followed a symlink"

def main():
    skills = {p.parent.name: p for p in ROOT.glob(".claude/skills/*/SKILL.md")}
    assert set(skills) == EXPECTED, f"Wrong skills: {skills.keys()}"
    for name, path in skills.items():
        text = path.read_text()
        match = re.match(r"^---\nname: ([a-z0-9-]+)\ndescription: (.+)\n---\n", text)
        assert match and match.group(1) == name and len(match.group(2)) > 20, f"Malformed skill: {path}"
        assert len(text.split("---", 2)[-1].strip()) > 100, f"Empty skill: {path}"
    for f in ["README.md", "CLAUDE.md", "docs/PRODUCT.md", "docs/DESIGN.md", "docs/SECURITY.md", "docs/VERIFICATION.md", "docs/TOOLS.md", "routines/weekly-maintenance.md"]:
        assert (ROOT / f).is_file(), f"Missing {f}"
    versions = {json.loads((ROOT / f).read_text())["version"] for f in ["package.json", ".claude-plugin/plugin.json"]}
    assert len(versions) == 1, f"Version mismatch: {versions}"
    with redirect_stdout(StringIO()):  # the installer lists every file
        check_installer()
    check_cli()
    print(f"PASS: {len(skills)} skills, required templates, dry-run, no-overwrite and symlink tests, npx installer.")
if __name__ == "__main__":
    main()
