# ClaspShell one-line installer for Windows.
# Usage (PowerShell): irm https://claspos.ai.studio/install.ps1 | iex
$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$Releases = 'https://github.com/GlimmaryKarlR/ClaspOs-Releases/releases/latest/download'
$Version = $env:CLASPOS_VERSION
$InstallDir = if ($env:CLASPOS_INSTALL_DIR) { $env:CLASPOS_INSTALL_DIR } else { Join-Path $HOME '.claspos' }
$BinDir = Join-Path $InstallDir 'bin'

function Info($m) { Write-Host ">> $m" -ForegroundColor Blue }
function Ok($m)   { Write-Host "OK $m" -ForegroundColor Green }
function Err($m)  { Write-Host "ERR $m" -ForegroundColor Red; exit 1 }

New-Item -ItemType Directory -Force -Path $BinDir | Out-Null

$arch = if ([Environment]::Is64BitOperatingSystem) { 'x64' } else { 'x86' }
$fileName = if ($Version) { "ClaspOs-$Version-windows.exe" } else { 'ClaspOs-windows.exe' }
$base = if ($Version) { "https://github.com/GlimmaryKarlR/ClaspOs-Releases/releases/download/v$Version" } else { $Releases }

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
if ($userPath -notlike "*$BinDir*") {
  [Environment]::SetEnvironmentVariable('Path', "$userPath;$BinDir", 'User')
  Ok "Added $BinDir to your PATH"
}

Info "Launching ClaspShell..."
Start-Process -FilePath $exePath

Ok "Done. Open a new terminal and run 'claspshell' to start ClaspShell."
