param(
  [Parameter(Mandatory = $true)]
  [string]$HostName,

  [Parameter(Mandatory = $true)]
  [string]$KeyPath,

  [string]$User = "ubuntu",
  [int]$Port = 22,
  [string]$Domain = "_",
  [string]$SiteName = "smart-yd",
  [string]$RemoteRoot = "/var/www/smart-yd",
  [switch]$SkipBuild
)

$ErrorActionPreference = "Stop"

function Require-Command {
  param([string]$Name)
  if (-not (Get-Command $Name -ErrorAction SilentlyContinue)) {
    throw "Required command not found: $Name"
  }
}

Require-Command "npm"
Require-Command "ssh"
Require-Command "scp"
Require-Command "tar"

$resolvedKey = (Resolve-Path -LiteralPath $KeyPath).Path

if (-not $SkipBuild) {
  npm run lint
  npm run build
}

$distPath = Join-Path $PSScriptRoot "..\dist"
$distIndex = Join-Path $distPath "index.html"
if (-not (Test-Path -LiteralPath $distIndex)) {
  throw "Build output not found: $distIndex"
}

$release = Get-Date -Format "yyyyMMddHHmmss"
$workDir = Join-Path ([System.IO.Path]::GetTempPath()) "$SiteName-$release"
New-Item -ItemType Directory -Path $workDir -Force | Out-Null

$archiveName = "$SiteName-$release.tar.gz"
$archivePath = Join-Path $workDir $archiveName
$nginxConfigPath = Join-Path $workDir "$SiteName.conf"
$remoteScriptPath = Join-Path $workDir "deploy-$SiteName.sh"

tar -C $distPath -czf $archivePath .

$nginxConfig = @(
  "server {",
  "  listen 80;",
  "  server_name $Domain;",
  "",
  "  root $RemoteRoot/current;",
  "  index index.html;",
  "",
  "  location / {",
  '    try_files $uri $uri/ /index.html;',
  "  }",
  "",
  "  location ~* \.(?:css|js|mjs|map|ico|png|jpg|jpeg|gif|svg|webp|woff2?)$ {",
  "    expires 1y;",
  '    add_header Cache-Control "public, immutable";',
  '    try_files $uri =404;',
  "  }",
  "}"
) -join "`n"
[System.IO.File]::WriteAllText($nginxConfigPath, $nginxConfig, [System.Text.Encoding]::UTF8)

$remoteRelease = "$RemoteRoot/releases/$release"
$remoteScript = @"
set -eu

if command -v apt-get >/dev/null 2>&1; then
  sudo apt-get update
  sudo apt-get install -y nginx
elif command -v dnf >/dev/null 2>&1; then
  sudo dnf install -y nginx
elif command -v yum >/dev/null 2>&1; then
  sudo yum install -y nginx
else
  echo "No supported package manager found. Install nginx manually, then rerun." >&2
  exit 1
fi

sudo mkdir -p "$RemoteRoot/releases" "$remoteRelease"
sudo tar -xzf "/tmp/$archiveName" -C "$remoteRelease"
sudo chown -R root:root "$remoteRelease"
sudo ln -sfn "$remoteRelease" "$RemoteRoot/current"
sudo mv "/tmp/$SiteName.conf" "/etc/nginx/conf.d/$SiteName.conf"
sudo nginx -t

if command -v systemctl >/dev/null 2>&1; then
  sudo systemctl enable nginx
  sudo systemctl reload nginx || sudo systemctl restart nginx
else
  sudo service nginx reload || sudo service nginx restart
fi

rm -f "/tmp/$archiveName" "/tmp/deploy-$SiteName.sh"
"@
$remoteScript = $remoteScript -replace "`r?`n", "`n"
[System.IO.File]::WriteAllText($remoteScriptPath, $remoteScript, [System.Text.Encoding]::UTF8)

$target = "$User@$HostName"
$scpArgs = @("-i", $resolvedKey, "-P", "$Port", $archivePath, $nginxConfigPath, $remoteScriptPath, "${target}:/tmp/")
$sshArgs = @("-i", $resolvedKey, "-p", "$Port", $target, "bash", "/tmp/deploy-$SiteName.sh")

scp @scpArgs
ssh @sshArgs

Write-Host "Deployment complete: http://$HostName"
