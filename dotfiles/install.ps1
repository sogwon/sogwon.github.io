# Installs these dotfiles on a Windows machine.
#   irm https://sogwon.github.io/dotfiles/install.ps1 | iex
# Every file it replaces is first copied next to itself as <name>.bak-<timestamp>.

$ErrorActionPreference = 'Stop'
$base  = 'https://sogwon.github.io/dotfiles'
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$code  = Join-Path $env:APPDATA 'Code\User'
$psDir = Join-Path ([Environment]::GetFolderPath('MyDocuments')) 'WindowsPowerShell'

$files = @(
    @{ src = 'shell/Microsoft.PowerShell_profile.ps1'; dst = Join-Path $psDir 'Microsoft.PowerShell_profile.ps1' }
    @{ src = 'vscode/settings.json';                   dst = Join-Path $code 'settings.json' }
    @{ src = 'vscode/keybindings.json';                dst = Join-Path $code 'keybindings.json' }
    @{ src = 'vscode/mcp.json';                        dst = Join-Path $code 'mcp.json' }
)

foreach ($f in $files) {
    New-Item -ItemType Directory -Force (Split-Path $f.dst) | Out-Null
    if (Test-Path $f.dst) { Copy-Item $f.dst "$($f.dst).bak-$stamp" }
    Invoke-WebRequest "$base/$($f.src)" -OutFile $f.dst -UseBasicParsing
    Write-Host "  $($f.src)  ->  $($f.dst)"
}

if (Get-Command code -ErrorAction SilentlyContinue) {
    $exts = (Invoke-WebRequest "$base/vscode/extensions.txt" -UseBasicParsing).Content -split "`r?`n" | Where-Object { $_ }
    foreach ($e in $exts) { code --install-extension $e --force | Out-Null; Write-Host "  extension $e" }
} else {
    Write-Host 'VS Code (code) not on PATH: extensions skipped.'
}

Write-Host 'Done. Git: set user.email yourself (git config --global user.email ...).'
