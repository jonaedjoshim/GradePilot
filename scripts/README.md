# NU syllabus extractor (dev-only)

One-time offline pipeline that drafts `src/data/nu/**` datasets from official
National University files on <https://www.nu.ac.bd/>. The React app never runs
this code — output JSON is reviewed by hand, then committed as plain JS data.

## Setup

```powershell
python -m pip install -r scripts/requirements-dev.txt
```

## Usage

```powershell
python scripts/extract-nu-syllabus.py list
python scripts/extract-nu-syllabus.py run physics 2024-2025 "1st Year"
python scripts/extract-nu-syllabus.py run-all
```

Output lands in `scripts/out/<dept>-<session>-<year>.json` (+ extracted `.txt`
for eyeballing). `scripts/.cache/` holds downloaded sources; both folders are
gitignored.

## Legacy .doc files (2013-2014 session)

Old syllabus ZIPs contain Word 97 `.doc` files. Convert each once (needs
Microsoft Word), then re-run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/convert-doc.ps1 -Path scripts/.cache/physics-2013-2014-1st-year.doc
python scripts/extract-nu-syllabus.py run physics 2013-2014 "1st Year"
```

Without Word, LibreOffice works too:
`soffice --convert-to "txt:Text (encoded):UTF8" <file>.doc`

## Known issues (verified 2026-12-14)

- **2024-2025 2nd-year links are broken on nu.ac.bd**: `syllabus-honours.php`
  lists files under `honours-second-year-2024-2025/` but every one returns
  HTTP 404. Only 1st-year 2024-2025 PDFs actually download. Entries were
  removed from `nu-sources.json` until NU uploads them.
- **Management 2013-2014 4th year** member is misspelled `Managment.doc` in the official ZIP.
- Old-syllabus `.doc` tables sometimes merge "or" (either/or) papers into one
  title cell, and some codes lose their marks cell. The parser prints warnings
  for these — treat every warning as "check by hand against the source".

## QA checklist (per dataset, before committing data)

- Credit sum matches the stated total in the source table.
- Course count matches ("X required courses").
- 6-digit codes unique; spaced codes (`21 99 01`) normalised.
- Practical/theory flag correct.
- Option-group rule ("any 2 sets") verified against the PDF text.
- `sourceUrl` + `publishedAt` recorded.
- Spot-check a few courses against the source PDF (nucgpa.com may be used only
  to cross-check numbers, never as the source of truth).
