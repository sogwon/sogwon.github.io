# Default to UTF-8 for cmdlets like Get-Content / Set-Content / Out-File.
# Windows PowerShell 5.1 otherwise reads BOM-less UTF-8 files as ANSI (CP949),
# which garbles Korean text.
$PSDefaultParameterValues['*:Encoding'] = 'utf8'

# Keep console input/output in UTF-8.
[Console]::InputEncoding = [Console]::OutputEncoding = [System.Text.UTF8Encoding]::new()
