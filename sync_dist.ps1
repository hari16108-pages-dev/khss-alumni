# Sync khss files to dist and cloudflare-deployment
$base = $PSScriptRoot
if (-not $base) { $base = "V:\My Drive\VIRA\Apps\creations\alumni\khss" }
$files = @(
    'index.html',
    'app.js',
    'memories.js',
    'style.css',
    'memories.css',
    'jobs.js',
    'jobs.css',
    'pwa.js',
    'sw.js',
    'KHSS_Database_Google_Sheets_Refresh_Macro.js',
    'manifest.json',
    'manifest.webmanifest',
    '_headers',
    '_redirects',
    'og-preview.png',
    'og-preview.jpg',
    'og-preview-square.png',
    'og-preview-square.jpg',
    'README.md',
    'CLOUDFLARE_DEPLOYMENT_GUIDE.md'
)

foreach ($f in $files) {
    $src = Join-Path $base $f
    if (Test-Path $src) {
        Copy-Item -Path $src -Destination (Join-Path $base 'dist') -Force
        Copy-Item -Path $src -Destination (Join-Path $base 'cloudflare-deployment') -Force
    }
}

$iconsSrc = Join-Path $base 'icons\*'
if (Test-Path (Join-Path $base 'icons')) {
    Copy-Item -Path $iconsSrc -Destination (Join-Path $base 'dist\icons') -Recurse -Force
    Copy-Item -Path $iconsSrc -Destination (Join-Path $base 'cloudflare-deployment\icons') -Recurse -Force
}

$zipPath = Join-Path $base 'cloudflare-deployment.zip'
if (Test-Path $zipPath) {
    Remove-Item $zipPath -Force
}
Compress-Archive -Path (Join-Path $base 'cloudflare-deployment\*') -DestinationPath $zipPath -Force
Write-Output "khss dist, cloudflare-deployment, and zip updated successfully!"
