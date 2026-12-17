# Build-Offline.ps1 — Бүкіл модульдік жобаны бір офлайн HTML файлға жинау
param(
  [string]$OutFile = "Algebra_7_Atlas_SingleFile.html"
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$html = [System.IO.File]::ReadAllText((Join-Path $root "index.html"), [System.Text.Encoding]::UTF8)

# Inline all local stylesheets
$html = [regex]::Replace($html, '<link\s+rel="stylesheet"\s+href="([^"]+)">', {
  param($m)
  $rel = $m.Groups[1].Value -replace '/', '\'
  $full = Join-Path $root $rel
  $css = [System.IO.File]::ReadAllText($full, [System.Text.Encoding]::UTF8)
  return "<style>`n/* === $rel === */`n$css`n</style>"
})

# Inline all local scripts
$html = [regex]::Replace($html, '<script\s+src="([^"]+)"></script>', {
  param($m)
  $rel = $m.Groups[1].Value -replace '/', '\'
  $full = Join-Path $root $rel
  $js = [System.IO.File]::ReadAllText($full, [System.Text.Encoding]::UTF8)
  # Prevent accidental </script> termination inside strings
  $js = $js.Replace('</script>', '<\/script>')
  return "<script>`n/* === $rel === */`n$js`n</script>"
})

$outPath = Join-Path $root $OutFile
[System.IO.File]::WriteAllText($outPath, $html, [System.Text.Encoding]::UTF8)
$kb = [math]::Round((Get-Item -LiteralPath $outPath).Length / 1KB, 1)
Write-Output "Built single-file offline bundle: $outPath ($kb KB)"
