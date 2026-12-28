Add-Type -AssemblyName System.Drawing

$baseDir = "c:\SRIMATHI RADHARANI\SRI RADHA KRSNA\SATHYABAMA\android OS\apps creation\khss"
$iconsDir = Join-Path $baseDir "icons"
if (-not (Test-Path $iconsDir)) { New-Item -ItemType Directory -Path $iconsDir -Force }

function Draw-KhssIcon([int]$size, [string]$filePath, [bool]$maskable = $false) {
    $bmp = New-Object System.Drawing.Bitmap($size, $size)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic

    # Background Gradient: Royal Navy to Deep Midnight
    $bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.PointF(0, 0)),
        (New-Object System.Drawing.PointF($size, $size)),
        [System.Drawing.Color]::FromArgb(255, 13, 34, 56),    # Deep Royal Navy #0d2238
        [System.Drawing.Color]::FromArgb(255, 5, 14, 25)      # Deep Midnight #050e19
    )

    if ($maskable) {
        $g.FillRectangle($bgBrush, 0, 0, $size, $size)
    } else {
        $cornerRad = [int]($size * 0.22)
        $rect = New-Object System.Drawing.Rectangle(0, 0, $size, $size)
        $path = New-Object System.Drawing.Drawing2D.GraphicsPath
        $d = $cornerRad * 2
        $path.AddArc($rect.X, $rect.Y, $d, $d, 180, 90)
        $path.AddArc($rect.Right - $d, $rect.Y, $d, $d, 270, 90)
        $path.AddArc($rect.Right - $d, $rect.Bottom - $d, $d, $d, 0, 90)
        $path.AddArc($rect.X, $rect.Bottom - $d, $d, $d, 90, 90)
        $path.CloseFigure()
        $g.FillPath($bgBrush, $path)

        # Gold Border
        $borderPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(180, 245, 158, 11), [Math]::Max(1.0, $size * 0.018))
        $g.DrawPath($borderPen, $path)
        $borderPen.Dispose()
    }
    $bgBrush.Dispose()

    $cx = $size / 2.0
    $cy = $size * 0.40

    # Decorative Gold Crest Ring
    $crestRadius = $size * 0.27
    $crestPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(100, 245, 158, 11), [Math]::Max(1.0, $size * 0.012))
    $crestPen.DashStyle = [System.Drawing.Drawing2D.DashStyle]::Dash
    $g.DrawEllipse($crestPen, ($cx - $crestRadius), ($cy - $crestRadius), ($crestRadius * 2), ($crestRadius * 2))
    $crestPen.Dispose()

    # Inner Solid Gold Ring
    $innerRadius = $size * 0.23
    $innerRingPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(210, 251, 191, 36), [Math]::Max(1.5, $size * 0.016))
    $g.DrawEllipse($innerRingPen, ($cx - $innerRadius), ($cy - $innerRadius), ($innerRadius * 2), ($innerRadius * 2))
    $innerRingPen.Dispose()

    # Draw Knowledge Torch / Flame (Symbol of Education)
    # Flame Outer
    $flamePath = New-Object System.Drawing.Drawing2D.GraphicsPath
    $flameTopY = $cy - ($size * 0.18)
    $flameMidY = $cy - ($size * 0.06)
    $flameBotY = $cy + ($size * 0.02)
    $flameW = $size * 0.08

    $flamePath.AddBezier($cx, $flameTopY, ($cx - $flameW * 1.5), ($flameTopY + $flameW * 1.2), ($cx - $flameW), $flameMidY, $cx, $flameBotY)
    $flamePath.AddBezier($cx, $flameBotY, ($cx + $flameW), $flameMidY, ($cx + $flameW * 1.5), ($flameTopY + $flameW * 1.2), $cx, $flameTopY)
    $flamePath.CloseFigure()

    $flameBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.PointF($cx, $flameTopY)),
        (New-Object System.Drawing.PointF($cx, $flameBotY)),
        [System.Drawing.Color]::FromArgb(255, 239, 68, 68),    # Crimson flame
        [System.Drawing.Color]::FromArgb(255, 251, 191, 36)    # Golden yellow core
    )
    $g.FillPath($flameBrush, $flamePath)
    $flameBrush.Dispose()
    $flamePath.Dispose()

    # Inner Golden Flame Core
    $innerFlame = New-Object System.Drawing.Drawing2D.GraphicsPath
    $inTopY = $flameTopY + ($size * 0.04)
    $inBotY = $flameBotY - ($size * 0.01)
    $inW = $flameW * 0.45
    $innerFlame.AddBezier($cx, $inTopY, ($cx - $inW * 1.4), ($inTopY + $inW * 1.2), ($cx - $inW), $flameMidY, $cx, $inBotY)
    $innerFlame.AddBezier($cx, $inBotY, ($cx + $inW), $flameMidY, ($cx + $inW * 1.4), ($inTopY + $inW * 1.2), $cx, $inTopY)
    $innerFlame.CloseFigure()
    $inFlameBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 255, 255, 230))
    $g.FillPath($inFlameBrush, $innerFlame)
    $inFlameBrush.Dispose()
    $innerFlame.Dispose()

    # Torch Bowl / Base
    $bowlW = $size * 0.12
    $bowlH = $size * 0.04
    $bowlRect = New-Object System.Drawing.RectangleF(($cx - $bowlW / 2.0), ($flameBotY - $bowlH * 0.3), $bowlW, $bowlH)
    $bowlBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 245, 158, 11))
    $g.FillEllipse($bowlBrush, $bowlRect)
    $bowlBrush.Dispose()

    # Open Book Symbol Below Flame
    $bookTop = $flameBotY + ($size * 0.02)
    $bookH = $size * 0.07
    $bookHalfW = $size * 0.14
    $bookPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 251, 191, 36), [Math]::Max(1.5, $size * 0.016))
    
    # Left Page
    $g.DrawArc($bookPen, ($cx - $bookHalfW), $bookTop, $bookHalfW, $bookH, 0, 180)
    # Right Page
    $g.DrawArc($bookPen, $cx, $bookTop, $bookHalfW, $bookH, 0, 180)
    # Spine line
    $g.DrawLine($bookPen, $cx, $bookTop, $cx, ($bookTop + $bookH * 0.9))
    $bookPen.Dispose()

    # Typography: "KHSSE"
    $fontSize = [Math]::Max(8.0, $size * 0.14)
    $fontFamily = New-Object System.Drawing.FontFamily("Arial")
    $font = New-Object System.Drawing.Font($fontFamily, $fontSize, [System.Drawing.FontStyle]::Bold)
    $textBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 255, 255, 255))
    $sf = New-Object System.Drawing.StringFormat
    $sf.Alignment = [System.Drawing.StringAlignment]::Center
    $sf.LineAlignment = [System.Drawing.StringAlignment]::Center

    $textY = $size * 0.74
    $g.DrawString("KHSSE", $font, $textBrush, $cx, $textY, $sf)
    $textBrush.Dispose()
    $font.Dispose()

    # Subtext "SAHUPURAM • 1972" for larger icons
    if ($size -ge 128) {
        $subFontSize = [Math]::Max(6.0, $size * 0.046)
        $subFont = New-Object System.Drawing.Font($fontFamily, $subFontSize, [System.Drawing.FontStyle]::Bold)
        $subBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(240, 245, 158, 11))
        $subY = $size * 0.88
        $g.DrawString("SAHUPURAM • 1972", $subFont, $subBrush, $cx, $subY, $sf)
        $subBrush.Dispose()
        $subFont.Dispose()
    }

    $fontFamily.Dispose()
    $sf.Dispose()
    $g.Dispose()

    $bmp.Save($filePath, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
    Write-Output "Generated: $filePath ($size x $size)"
}

$sizes = @(72, 96, 128, 144, 152, 180, 192, 384, 512)
foreach ($s in $sizes) {
    Draw-KhssIcon $s "$iconsDir\icon-$s.png" $false
}
Draw-KhssIcon 192 "$iconsDir\icon-maskable-192.png" $true
Draw-KhssIcon 512 "$iconsDir\icon-maskable-512.png" $true
Copy-Item "$iconsDir\icon-180.png" "$iconsDir\apple-touch-icon.png" -Force

Write-Output "All KHSSE Icons generated successfully!"
