#!/usr/bin/env python3
"""Install missing project skills and templates without overwriting files."""
from argparse import ArgumentParser
from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parents[1]
FILES = sorted([
    *ROOT.glob(".claude/skills/*/SKILL.md"),
    *ROOT.glob("docs/*.md"),
    *ROOT.glob("routines/*.md"),
    ROOT / "CLAUDE.md",
])

def install(target: Path, dry_run: bool = False) -> tuple[int, int]:
    if not target.is_dir():
        raise ValueError("Target must be an existing directory")
    target = target.resolve()
    copied = skipped = 0
    for source in FILES:
        relative = source.relative_to(ROOT)
        dest = target / relative
        # Avoid traversing symlinks or overwriting any existing entries.
        parents = [target / Path(*relative.parts[:i]) for i in range(1, len(relative.parts))]
        if dest.exists() or dest.is_symlink() or any(p.is_symlink() or (p.exists() and not p.is_dir()) for p in parents):
            print(f"SKIP {relative} (existing or unsafe path)")
            skipped += 1
            continue
        print(f"{'WOULD COPY' if dry_run else 'COPY'} {relative}")
        if not dry_run:
            dest.parent.mkdir(parents=True, exist_ok=True)
            with source.open("rb") as src, dest.open("xb") as dst:
                shutil.copyfileobj(src, dst)
        copied += 1
    return copied, skipped

if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("target", type=Path)
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()
    try:
        copied, skipped = install(args.target, args.dry_run)
        print(f"{'Would copy' if args.dry_run else 'Copied'} {copied}; skipped {skipped}.")
    except (ValueError, OSError) as error:
        parser.exit(1, f"Error: {error}\n")
