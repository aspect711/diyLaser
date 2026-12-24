"""Проверка относительных ссылок и изображений в Markdown проекта."""

import re
import subprocess
import sys
from pathlib import Path
from posixpath import normpath
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
LINK = re.compile(r"\]\(\s*(?:<([^>]+)>|([^\s)]+))")


def main():
    # Включаем новые файлы до git add. Регистр пути важен для ссылок на GitHub.
    output = subprocess.check_output(
        ["git", "ls-files", "-z", "--cached", "--others", "--exclude-standard"],
        cwd=ROOT,
    )
    files = {Path(p) for p in output.decode().split("\0") if p and (ROOT / p).is_file()}
    targets = files | {parent for path in files for parent in path.parents}
    checked = errors = 0
    for path in sorted(files):
        if path.suffix.lower() != ".md":
            continue
        fence = None
        for number, line in enumerate((ROOT / path).read_text(encoding="utf-8").splitlines(), 1):
            if fence:
                if line.strip() == fence:
                    fence = None
                continue
            marker = re.match(r"^ {0,3}(`{3,}|~{3,})", line)
            if marker:
                fence = marker[1]
                continue
            for link in LINK.finditer(re.sub(r"`[^`]*`", "", line)):
                url = urlsplit(link[1] or link[2])
                if url.scheme or url.netloc or not url.path:
                    continue
                checked += 1
                target = Path(normpath((path.parent / unquote(url.path)).as_posix()))
                if target not in targets:
                    print(f"{path}:{number} — путь не найден: {target}", file=sys.stderr)
                    errors += 1
    print(f"Проверено локальных ссылок и изображений — {checked}. Ошибок — {errors}.")
    return int(errors > 0)


if __name__ == "__main__":
    sys.exit(main())
