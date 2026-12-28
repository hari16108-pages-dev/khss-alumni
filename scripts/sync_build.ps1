$sourceDir = (Resolve-Path "$PSScriptRoot\..").Path
if (-not (Test-Path $sourceDir)) { $sourceDir = "c:\SRIMATHI RADHARANI\SRI RADHA KRSNA\SATHYABAMA\android OS\apps creation\alumni\khss" }
$distDir = "$sourceDir\dist"
$cfDir = "$sourceDir\cloudflare-deployment"
$zipPath = "$sourceDir\cloudflare-deployment.zip"

Write-Host "Syncing files to dist/ and cloudflare-deployment/..."
$filesToCopy = @(
    "index.html",
    "style.css",
    "app.js",
    "pwa.js",
    "sw.js",
    "manifest.json",
    "manifest.webmanifest",
    "og-preview.png",
    "og-preview.jpg",
    "og-preview-square.png",
    "og-preview-square.jpg",
    "logo-card.png",
    "logo-card.jpg",
    "_headers",
    "_redirects",
    "README.md",
    "CLOUDFLARE_DEPLOYMENT_GUIDE.md",
    "KHSS_Database_Google_Sheets_Refresh_Macro.js"
)

foreach ($f in $filesToCopy) {
    $src = Join-Path $sourceDir $f
    if (Test-Path $src) {
        Copy-Item $src -Destination $distDir -Force
        Copy-Item $src -Destination $cfDir -Force
    }
}

# Copy icons folder
Copy-Item -Path "$sourceDir\icons" -Destination $distDir -Recurse -Force
Copy-Item -Path "$sourceDir\icons" -Destination $cfDir -Recurse -Force

Write-Host "Creating fresh cloudflare-deployment.zip..."
if (Test-Path $zipPath) { Remove-Item $zipPath -Force }
Compress-Archive -Path "$cfDir\*" -DestinationPath $zipPath -CompressionLevel Optimal

$zipInfo = Get-Item $zipPath
Write-Host "Successfully generated $zipPath ($([math]::Round($zipInfo.Length / 1MB, 2)) MB)"

# Clean up temporary check scripts and unnecessary offline .xlsx files (always use live Google Sheet in Google Drive)
Get-ChildItem -Path $distDir -Filter "*.xlsx" -ErrorAction SilentlyContinue | Remove-Item -Force
Get-ChildItem -Path $cfDir -Filter "*.xlsx" -ErrorAction SilentlyContinue | Remove-Item -Force
if (Test-Path "$sourceDir\scripts\check_macro.ps1") { Remove-Item "$sourceDir\scripts\check_macro.ps1" -Force }
if (Test-Path "$sourceDir\scripts\update_drive.ps1") { Remove-Item "$sourceDir\scripts\update_drive.ps1" -Force }
if (Test-Path "$sourceDir\scripts\check_sheets.ps1") { Remove-Item "$sourceDir\scripts\check_sheets.ps1" -Force }
