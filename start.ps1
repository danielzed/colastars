$ErrorActionPreference = 'Stop'
$page = Join-Path $PSScriptRoot 'index.html'
$pageUri = ([System.Uri]$page).AbsoluteUri
$candidates = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "${env:ProgramFiles}\Microsoft\Edge\Application\msedge.exe",
  "${env:ProgramFiles}\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe"
)
$browser = $candidates | Where-Object { Test-Path $_ } | Select-Object -First 1

if ($browser) {
  $profile = Join-Path $env:LOCALAPPDATA 'ColaStarsApp'
  $browserArgs = @("--app=`"$pageUri`"", "--user-data-dir=`"$profile`"", '--window-size=500,920')
  Start-Process -FilePath $browser -ArgumentList $browserArgs
} else {
  Start-Process $page
}
