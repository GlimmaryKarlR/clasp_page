# ClaspShell one-line installer for Windows.
# Usage (PowerShell): irm https://raw.githubusercontent.com/GlimmaryKarlR/ClaspOs-Releases/main/install.ps1 | iex
$ErrorActionPreference = 'Stop'
# TLS 1.2 is required on Windows PowerShell 5.1; on PS7 these flags are inert.
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
# GitHub's API requires a User-Agent header on every request.
$PSUserAgent = @('User-Agent' = 'ClaspOS-Installer/1.0')

$Version = $env:CLASPOS_VERSION
$InstallDir = if ($env:CLASPOS_INSTALL_DIR) { $env:CLASPOS_INSTALL_DIR } else { Join-Path $HOME '.claspos' }
$BinDir = Join-Path $InstallDir 'bin'

function Info($m) { Write-Host ">> $m" -ForegroundColor Blue }
function Ok($m)   { Write-Host "OK $m" -ForegroundColor Green }
# throw (not exit) so the error stays contained when piped through iex —
# exit would terminate the user's entire PowerShell session.
function Err($m)  { Write-Host "ERR $m" -ForegroundColor Red; throw $m }

New-Item -ItemType Directory -Force -Path $BinDir | Out-Null

# Our release assets are versioned, so resolve the exact latest tag from the
# API before building the filename (a versionless ClaspOs-windows.exe 404s).
if (-not $Version) {
  try {
    $latest = Invoke-RestMethod -Uri 'https://api.github.com/repos/GlimmaryKarlR/ClaspOs-Releases/releases/latest' -Headers $PSUserAgent
    $Version = ($latest.tag_name -replace '^v', '')
  } catch {
    Err 'Could not determine the latest ClaspOS version'
  }
}
if (-not $Version) { Err 'Could not determine the latest ClaspOS version' }

$arch = if ([Environment]::Is64BitOperatingSystem) { 'x64' } else { 'x86' }
$fileName = "ClaspOs-$Version-windows.exe"
$base = "https://github.com/GlimmaryKarlR/ClaspOs-Releases/releases/download/v$Version"

Info "Installing ClaspShell (windows / $arch)..."
$exePath = Join-Path $InstallDir $fileName
Info "Downloading $fileName"
Invoke-WebRequest -Uri "$base/$fileName" -OutFile $exePath -UseBasicParsing

# Clear mark-of-the-web so SmartScreen does not block first launch.
Info "Clearing first-run flags"
try { Unblock-File -Path $exePath -ErrorAction Stop } catch { Write-Host "  (no mark-of-the-web present)" }

Ok "Installed to $exePath"

# Add to user PATH (no admin required).
$userPath = [Environment]::GetEnvironmentVariable('Path', 'User')
if (-not $userPath) { $userPath = '' }
if ($userPath -notlike "*$BinDir*") {
  $newPath = if ($userPath) { "$userPath;$BinDir" } else { $BinDir }
  [Environment]::SetEnvironmentVariable('Path', $newPath, 'User')
  Ok "Added $BinDir to your PATH"
}

Info "Launching ClaspShell..."
Start-Process -FilePath $exePath

Ok "Done. Open a new terminal and run 'claspshell' to start ClaspShell."
