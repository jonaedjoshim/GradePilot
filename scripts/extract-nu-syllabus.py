#!/usr/bin/env python3
"""Draft syllabus extractor for National University (nu.ac.bd) honours courses.

DEV-ONLY tool. The React app never imports it and nothing it prints is trusted
blindly: every dataset under ``src/data/nu`` is reviewed against the official
source file before it is committed. The output is a *starting draft*, not truth.

Pipeline for one unit (department + session + year):

    1. fetch  download the official file into ``scripts/.cache/``
    2. text   turn the file into plain text (pdf / docx / pre-converted doc)
    3. parse  best-effort guess of the "{code, title, marks, credits}" table

Commands::

    python scripts/extract-nu-syllabus.py list
    python scripts/extract-nu-syllabus.py run physics 2024-2025 "1st Year"
    python scripts/extract-nu-syllabus.py run-all
    python scripts/extract-nu-syllabus.py parse physics 2013-2014 "1st Year"

Requires ``pypdf`` (see ``scripts/requirements-dev.txt``). ``.doc`` sources need
a one-time conversion with ``scripts/convert-doc.ps1`` first.
"""

from __future__ import annotations

import argparse
import datetime as _dt
import json
import re
import sys
import urllib.error
import urllib.request
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SOURCES_FILE = ROOT / "nu-sources.json"
CACHE = ROOT / ".cache"
OUT = ROOT / "out"

USER_AGENT = "GradePilot syllabus extractor (dev script)"

START_RE = re.compile(r"(?:paper|course)\s*code", re.IGNORECASE)
TOTAL_RE = re.compile(r"total\s*[=:]?\s*(\d{2,4})\s+(\d{1,2})\b", re.IGNORECASE)
CODE_RE = re.compile(r"\b\d{6}\b")
ROW_RE = re.compile(r"(.+?)\s+(\d{1,3})\s+(\d{1,2})\b")
GROUP_RE = re.compile(r"\b(?i:group)\s*[-–:]?\s*([A-Z])\b")
SECTION_RE = re.compile(
    r"(core\s+courses?|compulsory\s+courses?|optional\s+courses?|"
    r"elective\s+courses?|applied\s+courses?|"
    r"any\s+(?:one|two|three|four)\s+sets?\s+from\s+(?:the\s+)?following\s+groups?)",
    re.IGNORECASE,
)
CHOOSE_RE = re.compile(r"any\s+(one|two|three|four)\s+sets?", re.IGNORECASE)
WORD_NUMBERS = {"one": 1, "two": 2, "three": 3, "four": 4}


# --------------------------------------------------------------------------- #
# sources
# --------------------------------------------------------------------------- #
def load_sources() -> dict:
    with SOURCES_FILE.open(encoding="utf-8") as handle:
        return json.load(handle)


def iter_units(sources: dict):
    base = sources["baseUrl"]
    for slug, dept in sources["departments"].items():
        for session, years in dept["sessions"].items():
            for year, entry in years.items():
                yield slug, dept, session, year, entry, base


def get_unit(slug: str, session: str, year: str) -> tuple[dict, str, dict, str]:
    sources = load_sources()
    base = sources["baseUrl"]
    dept = sources["departments"].get(slug)
    if dept is None:
        raise SystemExit(f"unknown department: {slug}")
    entry = dept["sessions"].get(session, {}).get(year)
    if entry is None:
        raise SystemExit(f"no source for {slug} / {session} / {year}")
    return sources, base, dept, entry


def unit_slug(slug: str, session: str, year: str) -> str:
    return f"{slug}-{session}-{year.lower().replace(' ', '-')}"


# --------------------------------------------------------------------------- #
# fetch
# --------------------------------------------------------------------------- #
def download(url: str, destination: Path) -> Path:
    if destination.exists() and destination.stat().st_size > 0:
        return destination
    destination.parent.mkdir(parents=True, exist_ok=True)
    print(f"  downloading {url}")
    request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    try:
        with urllib.request.urlopen(request, timeout=180) as response:
            destination.write_bytes(response.read())
    except urllib.error.HTTPError as error:
        raise SystemExit(f"HTTP {error.code} for {url} — NU link may be broken, remove or fix it in nu-sources.json") from error
    except urllib.error.URLError as error:
        raise SystemExit(f"could not download {url}: {error.reason}") from error
    return destination


def fetch(slug: str, session: str, year: str, entry: dict, base: str) -> Path:
    name = unit_slug(slug, session, year)
    fmt = entry["format"]

    if "archive" in entry:
        archive = download(base + entry["archive"], CACHE / Path(entry["archive"]).name)
        member = entry["member"].lower()
        with zipfile.ZipFile(archive) as bundle:
            match = next(
                (info for info in bundle.infolist() if Path(info.filename).name.lower() == member),
                None,
            )
            if match is None:
                raise SystemExit(
                    f"archive member {entry['member']!r} not found in {archive.name}"
                    + (f" ({entry['note']})" if entry.get("note") else "")
                )
            target = CACHE / f"{name}.{fmt}"
            target.write_bytes(bundle.read(match))
            return target

    return download(base + entry["url"], CACHE / f"{name}.{fmt}")


# --------------------------------------------------------------------------- #
# text
# --------------------------------------------------------------------------- #
def decode_bytes(raw: bytes) -> str:
    if raw.startswith(b"\xff\xfe") or raw.startswith(b"\xfe\xff"):
        return raw.decode("utf-16")
    for encoding in ("utf-8", "cp1252"):
        try:
            return raw.decode(encoding)
        except UnicodeDecodeError:
            continue
    return raw.decode("utf-8", errors="replace")


def docx_to_text(path: Path) -> str:
    with zipfile.ZipFile(path) as bundle:
        xml = bundle.read("word/document.xml").decode("utf-8", errors="replace")
    xml = xml.replace("</w:p>", "\n").replace("<w:tab/>", "\t").replace("</w:tc>", " ")
    return decode_bytes(re.sub(r"<[^>]+>", "", xml).encode("utf-8"))


def pdf_to_text(path: Path) -> str:
    try:
        from pypdf import PdfReader
    except ImportError:  # pragma: no cover - dev machine only
        raise SystemExit("pypdf missing: python -m pip install -r scripts/requirements-dev.txt")
    reader = PdfReader(str(path))
    return "\n".join((page.extract_text() or "") for page in reader.pages)


def to_text(path: Path, fmt: str) -> str:
    if fmt == "pdf":
        return pdf_to_text(path)
    if fmt == "docx":
        return docx_to_text(path)
    if fmt == "doc":
        converted = path.with_suffix(".txt")
        if not converted.exists():
            raise SystemExit(
                f"{path.name} is a legacy Word file. Convert it once with:\n"
                f'  powershell -ExecutionPolicy Bypass -File scripts/convert-doc.ps1 -Path "{path}"'
            )
        return decode_bytes(converted.read_bytes())
    return decode_bytes(path.read_bytes())


# --------------------------------------------------------------------------- #
# parse
# --------------------------------------------------------------------------- #
def find_table(flat: str) -> tuple[str, dict | None]:
    """Return the marks-distribution table slice and its stated totals."""
    start_match = START_RE.search(flat)
    if start_match is None:
        return "", None
    start = start_match.start()
    total_match = TOTAL_RE.search(flat, start)
    end = total_match.start() if total_match else min(len(flat), start + 6000)
    totals = None
    if total_match:
        totals = {"marks": int(total_match.group(1)), "credits": int(total_match.group(2))}
    return flat[start:end], totals


def headings_in(table: str) -> list[tuple[int, str, str | None]]:
    found: list[tuple[int, str, str | None]] = []
    for match in SECTION_RE.finditer(table):
        label = re.sub(r"\s+", " ", match.group(1)).strip().lower()
        choose_match = CHOOSE_RE.search(label)
        kind = f"any-{WORD_NUMBERS[choose_match.group(1).lower()]}-sets" if choose_match else label
        found.append((match.start(), kind, None))
    for match in GROUP_RE.finditer(table):
        found.append((match.start(), "group", match.group(1)))
    found.sort(key=lambda item: item[0])
    return found


def section_for(position: int, headings: list[tuple[int, str, str | None]]) -> str:
    current = "unclassified"
    for start, kind, letter in headings:
        if start > position:
            break
        if kind == "group":
            current = f"group-{letter}"
        elif kind == "any-0-sets":
            current = current
        else:
            current = kind.replace(" ", "-")
    return current


def parse_rows(table: str) -> list[dict]:
    headings = headings_in(table)
    codes = list(CODE_RE.finditer(table))
    rows: list[dict] = []

    for index, match in enumerate(codes):
        stop = codes[index + 1].start() if index + 1 < len(codes) else len(table)
        rest = table[match.end() : stop]
        row = ROW_RE.search(rest)
        section = section_for(match.start(), headings)
        if row is None:
            rows.append(
                {
                    "code": match.group(0),
                    "title": None,
                    "marks": None,
                    "credits": None,
                    "section": section,
                }
            )
            continue
        rows.append(
            {
                "code": match.group(0),
                "title": re.sub(r"\s+", " ", row.group(1)).strip(),
                "marks": int(row.group(2)),
                "credits": int(row.group(3)),
                "section": section,
            }
        )
    return rows


def build_option_groups(table: str, rows: list[dict]) -> tuple[list[dict], int | None]:
    packages: dict[str, list[str]] = {}
    for row in rows:
        section = row["section"]
        if section.startswith("group-") and row["title"]:
            packages.setdefault(section.split("-", 1)[1], []).append(row["code"])

    if not packages:
        return [], None

    choose_match = CHOOSE_RE.search(table)
    choose = WORD_NUMBERS[choose_match.group(1).lower()] if choose_match else None
    label = "Optional packages"
    if choose_match:
        label = re.sub(r"\s+", " ", choose_match.group(0)).strip()

    group = {
        "id": "optional",
        "label": label,
        "choose": choose,
        "packages": [{"id": key, "courses": packages[key]} for key in sorted(packages)],
    }
    return [group], choose


def expected_credits(rows: list[dict], option_groups: list[dict]) -> tuple[int, int]:
    """Credit total implied by the rows, honouring `choose` for optional packages."""
    credits = {row["code"]: row["credits"] or 0 for row in rows}
    grouped = {
        code for group in option_groups for package in group["packages"] for code in package["courses"]
    }
    fixed = sum(row["credits"] or 0 for row in rows if row["code"] not in grouped)
    if not option_groups or not option_groups[0]["choose"]:
        return fixed, fixed
    packages = option_groups[0]["packages"]
    choose = min(option_groups[0]["choose"], len(packages))
    sums = sorted(sum(credits.get(code, 0) for code in package["courses"]) for package in packages)
    return fixed + sum(sums[:choose]), fixed + sum(sums[-choose:])


def collect_warnings(
    rows: list[dict],
    totals: dict | None,
    choose: int | None,
    option_groups: list[dict],
) -> list[str]:
    warnings: list[str] = []

    unparsed = [row["code"] for row in rows if row["title"] is None]
    if unparsed:
        warnings.append(f"{len(unparsed)} course code(s) had no readable title/marks/credits: {', '.join(unparsed)}")

    codes = [row["code"] for row in rows]
    duplicates = sorted({code for code in codes if codes.count(code) > 1})
    if duplicates:
        warnings.append(f"duplicate course code(s): {', '.join(duplicates)}")

    low, high = expected_credits(rows, option_groups)
    if totals is None:
        warnings.append("no 'Total=' row found — check the table boundary by hand")
    elif not low <= totals["credits"] <= high:
        expected = f"{low}" if low == high else f"{low}–{high}"
        warnings.append(f"credit total {expected} does not match stated total {totals['credits']}")

    for row in rows:
        title = row["title"] or ""
        if len(title) > 120:
            warnings.append(f"{row['code']} title looks merged/wrapped ({len(title)} chars): {title[:60]}…")
        if re.search(r"\bor\b", title, re.IGNORECASE):
            warnings.append(f"{row['code']} title contains 'or' — probably an either/or paper: {title[:60]}")

    if choose is None and any(row["section"].startswith("group-") for row in rows):
        warnings.append("group packages found but 'any N sets' rule was not detected — set `choose` by hand")

    return warnings


def parse_text(text: str) -> dict:
    flat = re.sub(r"\s+", " ", text)
    table, totals = find_table(flat)
    if not table:
        return {
            "total": None,
            "courses": [],
            "optionGroups": [],
            "warnings": ["no marks-distribution table found (looked for 'Paper Code' / 'Course Code')"],
        }
    rows = parse_rows(table)
    option_groups, choose = build_option_groups(table, rows)
    return {
        "total": totals,
        "courses": rows,
        "optionGroups": option_groups,
        "warnings": collect_warnings(rows, totals, choose, option_groups),
    }


# --------------------------------------------------------------------------- #
# commands
# --------------------------------------------------------------------------- #
def cmd_list() -> None:
    for slug, dept, session, year, entry, _base in iter_units(load_sources()):
        cached = "cached" if any(CACHE.glob(f"{unit_slug(slug, session, year)}.*")) else "-"
        print(f"{slug:20} {dept['title']:22} {session:10} {year:9} {entry['format']:5} {cached}")


def cmd_run(slug: str, session: str, year: str) -> dict:
    _sources, base, dept, entry = get_unit(slug, session, year)
    print(f"== {dept['title']} / {session} / {year} ({entry['format']})")
    path = fetch(slug, session, year, entry, base)
    text = to_text(path, entry["format"])
    draft = parse_text(text)

    OUT.mkdir(parents=True, exist_ok=True)
    name = unit_slug(slug, session, year)
    (OUT / f"{name}.txt").write_text(text, encoding="utf-8")

    payload = {
        "department": slug,
        "title": dept["title"],
        "programme": dept["programme"],
        "session": session,
        "year": year,
        "source": {
            "url": base + (entry.get("url") or entry.get("archive", "")),
            "format": entry["format"],
            "publishedAt": entry.get("publishedAt"),
        },
        "extractedAt": _dt.date.today().isoformat(),
        **draft,
    }
    (OUT / f"{name}.json").write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    print(f"  courses={len(draft['courses'])} credits={sum(c['credits'] or 0 for c in draft['courses'])}")
    for warning in draft["warnings"]:
        print(f"  ! {warning}")
    print(f"  -> {OUT / (name + '.json')}")
    return payload


def cmd_run_all() -> None:
    for slug, _dept, session, year, _entry, _base in iter_units(load_sources()):
        try:
            cmd_run(slug, session, year)
        except SystemExit as error:
            print(f"  skipped: {error}")


def cmd_parse(slug: str, session: str, year: str) -> dict:
    _sources, _base, dept, entry = get_unit(slug, session, year)
    path = CACHE / f"{unit_slug(slug, session, year)}.{entry['format']}"
    if not path.exists():
        raise SystemExit(f"{path.name} is not cached yet — run `run {slug} {session} \"{year}\"` first")
    return parse_text(to_text(path, entry["format"]))


def main(argv: list[str]) -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = parser.add_subparsers(dest="command", required=True)

    sub.add_parser("list", help="list configured departments/sessions/years")
    sub.add_parser("run-all", help="fetch + parse every configured unit")

    run = sub.add_parser("run", help="fetch + text + parse one unit")
    run.add_argument("department")
    run.add_argument("session")
    run.add_argument("year")

    parse = sub.add_parser("parse", help="re-parse an already fetched unit")
    parse.add_argument("department")
    parse.add_argument("session")
    parse.add_argument("year")

    args = parser.parse_args(argv)

    if args.command == "list":
        cmd_list()
    elif args.command == "run":
        cmd_run(args.department, args.session, args.year)
    elif args.command == "run-all":
        cmd_run_all()
    elif args.command == "parse":
        print(json.dumps(cmd_parse(args.department, args.session, args.year), indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
