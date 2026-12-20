$ErrorActionPreference = 'Stop'
$page = Join-Path $PSScriptRoot 'watch\index.html'
$pageUri = ([System.Uri]$page).AbsoluteUri
$candidates = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "${env:ProgramFiles}\Microsoft\Edge\Application\msedge.exe",
  "${env:ProgramFiles}\Google\Chrome\Application\chrome.exe"
)
$browser = $candidates | Where-Object { Test-Path $_ } | Select-Object -First 1
if ($browser) {
  $profile = Join-Path $env:LOCALAPPDATA 'ColaStarsWatchDemo'
  $args = @("--app=`"$pageUri`"", "--user-data-dir=`"$profile`"", '--window-size=360,420')
  Start-Process -FilePath $browser -ArgumentList $args
} else {
  Start-Process $page
}
