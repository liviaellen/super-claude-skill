#!/usr/bin/env python3
"""Check kit structure and exercise the safe installer in a temporary directory."""
from pathlib import Path
import re
import tempfile
from install import install

ROOT = Path(__file__).resolve().parents[1]
EXPECTED = {"super-claude", "verify", "maintain", "review-changes", "optimize", "explain-system"}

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
    print(f"PASS: {len(skills)} skills, required templates, dry-run, no-overwrite and symlink tests.")
if __name__ == "__main__":
    main()
