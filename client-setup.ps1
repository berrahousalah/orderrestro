# OrderRestro Client PC Setup Script (Windows / PostgreSQL 16)
# Run in PowerShell (run as Administrator to add the Windows Firewall rule).
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

Write-Host "=== 1. Checking PostgreSQL 16 service ===" -ForegroundColor Cyan
$pgService = Get-Service -Name "*postgres*" -ErrorAction SilentlyContinue | Select-Object -First 1
if ($pgService) {
  if ($pgService.Status -ne "Running") {
    Write-Host "Starting $($pgService.Name)..." -ForegroundColor Yellow
    Start-Service $pgService.Name
  }
  Write-Host "PostgreSQL service '$($pgService.Name)' is $($pgService.Status)." -ForegroundColor Green
} else {
  Write-Warning "No PostgreSQL Windows service found. Ensure PostgreSQL 16 is installed and listening on port 5432."
}

Write-Host "`n=== 2. Checking apps/backend/.env ===" -ForegroundColor Cyan
$envPath = Join-Path $PSScriptRoot "apps\backend\.env"
if (-not (Test-Path $envPath)) {
  Copy-Item (Join-Path $PSScriptRoot "apps\backend\.env.example") $envPath
  Write-Warning "Created apps/backend/.env from .env.example. Update DATABASE_URL and JWT_SECRET before production use!"
} else {
  Write-Host "Found apps/backend/.env" -ForegroundColor Green
}

Write-Host "`n=== 3. Syncing Prisma schema & generating client ===" -ForegroundColor Cyan
pnpm --filter @nodedr-restaurant/backend exec prisma db push
pnpm --filter @nodedr-restaurant/backend exec prisma generate

Write-Host "`n=== 4. Building production bundles ===" -ForegroundColor Cyan
pnpm --filter @nodedr-restaurant/types build
pnpm --filter @nodedr-restaurant/backend build
pnpm --filter web build

Write-Host "`n=== 5. Configuring Windows Firewall (TCP 3000 for Mobile/LAN) ===" -ForegroundColor Cyan
$ruleName = "OrderRestro Web (3000)"
$isAdmin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
if ($isAdmin) {
  $existing = Get-NetFirewallRule -DisplayName $ruleName -ErrorAction SilentlyContinue
  if (-not $existing) {
    New-NetFirewallRule -DisplayName $ruleName -Direction Inbound -LocalPort 3000 -Protocol TCP -Action Allow | Out-Null
    Write-Host "Added Windows Firewall inbound rule '$ruleName'." -ForegroundColor Green
  } else {
    Write-Host "Windows Firewall rule '$ruleName' already exists." -ForegroundColor Green
  }
} else {
  Write-Warning "Not running as Administrator — skipped firewall rule. Re-run PowerShell as Administrator or run:"
  Write-Host "  New-NetFirewallRule -DisplayName `"$ruleName`" -Direction Inbound -LocalPort 3000 -Protocol TCP -Action Allow" -ForegroundColor Yellow
}

Write-Host "`n=== Setup Complete ===" -ForegroundColor Green
$ips = Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue |
  Where-Object { $_.InterfaceAlias -notlike "*Loopback*" -and $_.IPAddress -notlike "169.254.*" } |
  Select-Object -ExpandProperty IPAddress
Write-Host "Double-click start-restaurant.bat to launch OrderRestro." -ForegroundColor White
Write-Host "Local PC URL: http://localhost:3000" -ForegroundColor White
foreach ($ip in $ips) {
  Write-Host "Mobile / LAN URL: http://$($ip):3000" -ForegroundColor Cyan
}
