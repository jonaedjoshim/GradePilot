# Convert a legacy Word (.doc) file to plain text with Microsoft Word.
#
# The 2013-2014 National University syllabus archives ship Word 97 (.doc)
# files, which no pure-Python reader handles reliably. Run this once per file;
# extract-nu-syllabus.py then picks up the sibling .txt automatically.
#
#   powershell -ExecutionPolicy Bypass -File scripts/convert-doc.ps1 -Path scripts/.cache/physics-2013-2014-1st-year.doc
#
# Alternative if Word is not installed: `soffice --convert-to "txt:Text (encoded):UTF8" <file>`

param(
    [Parameter(Mandatory = $true)]
    [string]$Path
)

$ErrorActionPreference = 'Stop'
$src = (Resolve-Path -LiteralPath $Path).Path
$dst = [System.IO.Path]::ChangeExtension($src, '.txt')

$word = $null
try {
    $word = New-Object -ComObject Word.Application
    $word.Visible = $false
    $word.DisplayAlerts = 0
    $doc = $word.Documents.Open($src, $false, $true)
    # 7 = wdFormatUnicodeText, keeps Bangla text intact
    $doc.SaveAs([ref]$dst, [ref]7)
    $doc.Close($false)
    Write-Host "saved $dst"
}
finally {
    if ($word) { $word.Quit() }
}
