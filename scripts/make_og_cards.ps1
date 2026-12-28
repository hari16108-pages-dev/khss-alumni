Add-Type -AssemblyName System.Drawing

$baseDir = "c:\SRIMATHI RADHARANI\SRI RADHA KRSNA\SATHYABAMA\android OS\apps creation\khss"

function Create-KhssOgPreviewImage {
    param(
        [string]$outputPathPng,
        [string]$outputPathJpg
    )

    $width = 1200
    $height = 630

    $bmp = New-Object System.Drawing.Bitmap $width, $height, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic

    # 1. Background Gradient (Deep Royal Navy & Midnight)
    $p1 = New-Object System.Drawing.PointF 0.0, 0.0
    $p2 = New-Object System.Drawing.PointF ([float]$width), ([float]$height)
    $cTop = [System.Drawing.Color]::FromArgb(255, 11, 28, 48)
    $cBot = [System.Drawing.Color]::FromArgb(255, 4, 10, 18)
    $bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush $p1, $p2, $cTop, $cBot
    $g.FillRectangle($bgBrush, 0, 0, $width, $height)
    $bgBrush.Dispose()

    # 2. Subtle Glows
    $glowPath = New-Object System.Drawing.Drawing2D.GraphicsPath
    $glowPath.AddEllipse(20, -50, 480, 480)
    $pbg = New-Object System.Drawing.Drawing2D.PathGradientBrush $glowPath
    $pbg.CenterColor = [System.Drawing.Color]::FromArgb(45, 14, 165, 233)
    $pbg.SurroundColors = @([System.Drawing.Color]::FromArgb(0, 4, 10, 18))
    $g.FillPath($pbg, $glowPath)
    $pbg.Dispose()
    $glowPath.Dispose()

    $glowPath2 = New-Object System.Drawing.Drawing2D.GraphicsPath
    $glowPath2.AddEllipse(750, 250, 520, 520)
    $pbg2 = New-Object System.Drawing.Drawing2D.PathGradientBrush $glowPath2
    $pbg2.CenterColor = [System.Drawing.Color]::FromArgb(45, 245, 158, 11)
    $pbg2.SurroundColors = @([System.Drawing.Color]::FromArgb(0, 4, 10, 18))
    $g.FillPath($pbg2, $glowPath2)
    $pbg2.Dispose()
    $glowPath2.Dispose()

    # 3. Outer Decorative Border Frame
    $borderPen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(90, 245, 158, 11)), 2.5
    $g.DrawRectangle($borderPen, 24, 24, ($width - 48), ($height - 48))
    $borderPen.Dispose()

    # Corner Accents
    $cornerPen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(230, 245, 158, 11)), 4.0
    $cLen = 42
    # Top-Left
    $g.DrawLine($cornerPen, 20, 20, (20 + $cLen), 20)
    $g.DrawLine($cornerPen, 20, 20, 20, (20 + $cLen))
    # Top-Right
    $g.DrawLine($cornerPen, ($width - 20 - $cLen), 20, ($width - 20), 20)
    $g.DrawLine($cornerPen, ($width - 20), 20, ($width - 20), (20 + $cLen))
    # Bottom-Left
    $g.DrawLine($cornerPen, 20, ($height - 20), (20 + $cLen), ($height - 20))
    $g.DrawLine($cornerPen, 20, ($height - 20 - $cLen), 20, ($height - 20))
    # Bottom-Right
    $g.DrawLine($cornerPen, ($width - 20 - $cLen), ($height - 20), ($width - 20), ($height - 20))
    $g.DrawLine($cornerPen, ($width - 20), ($height - 20 - $cLen), ($width - 20), ($height - 20))
    $cornerPen.Dispose()

    # 4. Kicker Badge: "KAMLAVATI HR. SEC. SCHOOL, SAHUPURAM (DCW) • ESTD. 1972"
    $fontKicker = New-Object System.Drawing.Font "Arial", 13, ([System.Drawing.FontStyle]::Bold)
    $brushGold = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 245, 158, 11))
    $g.DrawString("★ KAMLAVATI HIGHER SECONDARY SCHOOL, SAHUPURAM (DCW) • ESTD. 1972 ★", $fontKicker, $brushGold, 80, 75)
    $fontKicker.Dispose()

    # 5. Main Title: "GLOBAL ALUMNI CONNECT"
    $fontTitle = New-Object System.Drawing.Font "Arial", 46, ([System.Drawing.FontStyle]::Bold)
    $brushWhite = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 255, 255, 255))
    $g.DrawString("GLOBAL ALUMNI CONNECT", $fontTitle, $brushWhite, 80, 115)
    $fontTitle.Dispose()

    # 6. Tamil Sub-Banner
    $fontSub = New-Object System.Drawing.Font "Arial", 22, ([System.Drawing.FontStyle]::Bold)
    $brushSky = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 56, 189, 248))
    $g.DrawString("Connecting All Batches Across Five Decades (1972 – 2026+)", $fontSub, $brushSky, 80, 195)
    $fontSub.Dispose()

    # 7. Subtitle / Description
    $fontDesc = New-Object System.Drawing.Font "Arial", 15, ([System.Drawing.FontStyle]::Regular)
    $brushMuted = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(240, 203, 213, 225))
    $descText = "Official Alumni Platform connecting schoolmates, faculty, and scholars of CBSE & Matriculation wings across 40+ countries. Featuring Universal Conference Hall, Directory, Mentorship & Memories."
    $rectDesc = New-Object System.Drawing.RectangleF 80, 245, 680, 80
    $g.DrawString($descText, $fontDesc, $brushMuted, $rectDesc)
    $fontDesc.Dispose()

    # 8. Feature KPI Badges
    $kpis = @(
        @{ Label = "Batches"; Val = "50+ Years (1972–2026+)" },
        @{ Label = "Network"; Val = "10,000+ Alumni Worldwide" },
        @{ Label = "Campus"; Val = "DCW Township, Sahupuram" },
        @{ Label = "Portal"; Val = "Directory • Chat • Video • Mentorship" }
    )
    $cardX = 80
    $cardY = 345
    $cardW = 160
    $cardH = 68
    $cardGap = 16
    for ($i = 0; $i -lt $kpis.Count; $i++) {
        $x = $cardX + ($i * ($cardW + $cardGap))
        $bRect = New-Object System.Drawing.Rectangle $x, $cardY, $cardW, $cardH
        $bBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(40, 255, 255, 255))
        $g.FillRectangle($bBrush, $bRect)
        $bBrush.Dispose()

        $bPen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(60, 245, 158, 11)), 1.2
        $g.DrawRectangle($bPen, $bRect)
        $bPen.Dispose()

        $fVal = New-Object System.Drawing.Font "Arial", 9.5, ([System.Drawing.FontStyle]::Bold)
        $fLbl = New-Object System.Drawing.Font "Arial", 8, ([System.Drawing.FontStyle]::Regular)
        $bGold = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 251, 191, 36))
        $bDim = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(200, 148, 163, 184))

        $g.DrawString($kpis[$i].Val, $fVal, $bGold, ($x + 8), ($cardY + 12))
        $g.DrawString($kpis[$i].Label, $fLbl, $bDim, ($x + 8), ($cardY + 38))

        $fVal.Dispose()
        $fLbl.Dispose()
        $bGold.Dispose()
        $bDim.Dispose()
    }

    # 9. Right-Side Emblem Shield
    $iconX = 930
    $iconY = 240
    $iconRadius = 135

    # Glowing rings
    $shieldPen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(200, 245, 158, 11)), 3.5
    $g.DrawEllipse($shieldPen, ($iconX - $iconRadius), ($iconY - $iconRadius), ($iconRadius * 2), ($iconRadius * 2))
    $shieldPen.Dispose()

    $shieldBg = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(180, 15, 34, 56))
    $g.FillEllipse($shieldBg, ($iconX - $iconRadius), ($iconY - $iconRadius), ($iconRadius * 2), ($iconRadius * 2))
    $shieldBg.Dispose()

    # Inner decorative dashed circle
    $dashPen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(120, 251, 191, 36)), 2.0
    $dashPen.DashStyle = [System.Drawing.Drawing2D.DashStyle]::Dash
    $g.DrawEllipse($dashPen, ($iconX - $iconRadius + 14), ($iconY - $iconRadius + 14), (($iconRadius - 14) * 2), (($iconRadius - 14) * 2))
    $dashPen.Dispose()

    # Emblem Text
    $fEmblem = New-Object System.Drawing.Font "Arial", 28, ([System.Drawing.FontStyle]::Bold)
    $fEmblemSub = New-Object System.Drawing.Font "Arial", 12, ([System.Drawing.FontStyle]::Bold)
    $sfC = New-Object System.Drawing.StringFormat
    $sfC.Alignment = [System.Drawing.StringAlignment]::Center
    $sfC.LineAlignment = [System.Drawing.StringAlignment]::Center

    $g.DrawString("KHSSE", $fEmblem, $brushWhite, $iconX, ($iconY - 10), $sfC)
    $g.DrawString("SAHUPURAM", $fEmblemSub, $brushGold, $iconX, ($iconY + 32), $sfC)
    $fEmblem.Dispose()
    $fEmblemSub.Dispose()
    $sfC.Dispose()

    # 10. Bottom Footer Strip (pointing explicitly to https://khss-alumni.pages.dev)
    $footY = 530
    $footPen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(45, 245, 158, 11)), 1.5
    $g.DrawLine($footPen, 80, $footY, ($width - 80), $footY)
    $footPen.Dispose()

    $fFoot = New-Object System.Drawing.Font "Arial", 12, ([System.Drawing.FontStyle]::Bold)
    $bFoot = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(240, 251, 191, 36))
    $g.DrawString("🌐 https://khss-alumni.pages.dev", $fFoot, $bFoot, 80, ($footY + 16))
    $fFoot.Dispose()
    $bFoot.Dispose()

    $fFoot2 = New-Object System.Drawing.Font "Arial", 11.5, ([System.Drawing.FontStyle]::Regular)
    $bFoot2 = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(210, 148, 163, 184))
    $g.DrawString("Official Alumni Portal • Kamlavati Hr. Sec. School, Sahupuram, Thoothukudi District, TN – 628229", $fFoot2, $bFoot2, 420, ($footY + 17))
    $fFoot2.Dispose()
    $bFoot2.Dispose()

    $brushWhite.Dispose()
    $brushGold.Dispose()
    $brushSky.Dispose()
    $brushMuted.Dispose()
    $g.Dispose()

    $bmp.Save($outputPathPng, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Save($outputPathJpg, [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $bmp.Dispose()
    Write-Output "Created Preview Card: $outputPathPng and $outputPathJpg"
}

function Create-KhssOgSquareImage {
    param(
        [string]$outputPathPng,
        [string]$outputPathJpg
    )

    $size = 600
    $bmp = New-Object System.Drawing.Bitmap $size, $size, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

    # Background
    $bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.PointF(0, 0)),
        (New-Object System.Drawing.PointF($size, $size)),
        [System.Drawing.Color]::FromArgb(255, 11, 28, 48),
        [System.Drawing.Color]::FromArgb(255, 4, 10, 18)
    )
    $g.FillRectangle($bgBrush, 0, 0, $size, $size)
    $bgBrush.Dispose()

    # Border
    $bPen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(180, 245, 158, 11)), 4.0
    $g.DrawRectangle($bPen, 18, 18, ($size - 36), ($size - 36))
    $bPen.Dispose()

    # Central Shield
    $cx = 300
    $cy = 210
    $r = 120
    $shieldPen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(240, 245, 158, 11)), 3.0
    $g.DrawEllipse($shieldPen, ($cx - $r), ($cy - $r), ($r * 2), ($r * 2))
    $shieldPen.Dispose()

    $shieldBg = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(180, 15, 34, 56))
    $g.FillEllipse($shieldBg, ($cx - $r), ($cy - $r), ($r * 2), ($r * 2))
    $shieldBg.Dispose()

    $sf = New-Object System.Drawing.StringFormat
    $sf.Alignment = [System.Drawing.StringAlignment]::Center
    $sf.LineAlignment = [System.Drawing.StringAlignment]::Center

    $f1 = New-Object System.Drawing.Font "Arial", 38, ([System.Drawing.FontStyle]::Bold)
    $bWhite = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::White)
    $g.DrawString("KHSSE", $f1, $bWhite, $cx, ($cy - 12), $sf)
    $f1.Dispose()

    $f2 = New-Object System.Drawing.Font "Arial", 14, ([System.Drawing.FontStyle]::Bold)
    $bGold = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 245, 158, 11))
    $g.DrawString("SAHUPURAM • ESTD 1972", $f2, $bGold, $cx, ($cy + 38), $sf)
    $f2.Dispose()

    # Title Below Shield
    $f3 = New-Object System.Drawing.Font "Arial", 22, ([System.Drawing.FontStyle]::Bold)
    $g.DrawString("GLOBAL ALUMNI CONNECT", $f3, $bWhite, $cx, 395, $sf)
    $f3.Dispose()

    $f4 = New-Object System.Drawing.Font "Arial", 13, ([System.Drawing.FontStyle]::Regular)
    $bSky = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 147, 197, 253))
    $g.DrawString("Kamlavati Hr. Sec. School, Sahupuram (DCW)", $f4, $bSky, $cx, 435, $sf)
    $f4.Dispose()

    $f5 = New-Object System.Drawing.Font "Arial", 11.5, ([System.Drawing.FontStyle]::Regular)
    $bDim = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(200, 148, 163, 184))
    $g.DrawString("Uniting All Batches 1972 – 2026+ Across the Globe", $f5, $bDim, $cx, 470, $sf)
    $f5.Dispose()

    # URL Badge
    $fUrl = New-Object System.Drawing.Font "Arial", 12, ([System.Drawing.FontStyle]::Bold)
    $g.DrawString("khss-alumni.pages.dev", $fUrl, $bGold, $cx, 515, $sf)
    $fUrl.Dispose()

    $sf.Dispose()
    $bWhite.Dispose()
    $bGold.Dispose()
    $bSky.Dispose()
    $bDim.Dispose()
    $g.Dispose()

    $bmp.Save($outputPathPng, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Save($outputPathJpg, [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $bmp.Dispose()
    Write-Output "Created Square Preview Card: $outputPathPng and $outputPathJpg"
}

function Create-KhssLogoCard {
    param(
        [string]$outputPathPng,
        [string]$outputPathJpg
    )

    $size = 800
    $bmp = New-Object System.Drawing.Bitmap $size, $size, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

    # Background
    $bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.PointF(0, 0)),
        (New-Object System.Drawing.PointF($size, $size)),
        [System.Drawing.Color]::FromArgb(255, 15, 23, 42),
        [System.Drawing.Color]::FromArgb(255, 2, 6, 23)
    )
    $g.FillRectangle($bgBrush, 0, 0, $size, $size)
    $bgBrush.Dispose()

    # Outer Shield / Double Gold Border
    $bPen1 = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(220, 245, 158, 11)), 6.0
    $g.DrawRectangle($bPen1, 28, 28, ($size - 56), ($size - 56))
    $bPen1.Dispose()

    $bPen2 = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(100, 245, 158, 11)), 2.0
    $g.DrawRectangle($bPen2, 40, 40, ($size - 80), ($size - 80))
    $bPen2.Dispose()

    # Central Round Emblem
    $cx = 400
    $cy = 320
    $r = 190

    $glowPath = New-Object System.Drawing.Drawing2D.GraphicsPath
    $glowPath.AddEllipse(($cx - $r - 30), ($cy - $r - 30), (($r + 30) * 2), (($r + 30) * 2))
    $pbg = New-Object System.Drawing.Drawing2D.PathGradientBrush $glowPath
    $pbg.CenterColor = [System.Drawing.Color]::FromArgb(60, 245, 158, 11)
    $pbg.SurroundColors = @([System.Drawing.Color]::FromArgb(0, 15, 23, 42))
    $g.FillPath($pbg, $glowPath)
    $pbg.Dispose()
    $glowPath.Dispose()

    $shieldBg = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(240, 15, 34, 56))
    $g.FillEllipse($shieldBg, ($cx - $r), ($cy - $r), ($r * 2), ($r * 2))
    $shieldBg.Dispose()

    $shieldPen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(255, 245, 158, 11)), 4.5
    $g.DrawEllipse($shieldPen, ($cx - $r), ($cy - $r), ($r * 2), ($r * 2))
    $shieldPen.Dispose()

    # Inner dotted circle
    $dotPen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(180, 251, 191, 36)), 2.5
    $dotPen.DashStyle = [System.Drawing.Drawing2D.DashStyle]::Dot
    $g.DrawEllipse($dotPen, ($cx - $r + 18), ($cy - $r + 18), (($r - 18) * 2), (($r - 18) * 2))
    $dotPen.Dispose()

    $sf = New-Object System.Drawing.StringFormat
    $sf.Alignment = [System.Drawing.StringAlignment]::Center
    $sf.LineAlignment = [System.Drawing.StringAlignment]::Center

    $bWhite = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::White)
    $bGold = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 245, 158, 11))
    $bSky = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 56, 189, 248))
    $bDim = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(200, 148, 163, 184))

    # KHSSE Monogram
    $fMono = New-Object System.Drawing.Font "Arial", 60, ([System.Drawing.FontStyle]::Bold)
    $g.DrawString("KHSSE", $fMono, $bWhite, $cx, ($cy - 25), $sf)
    $fMono.Dispose()

    $fMonoSub = New-Object System.Drawing.Font "Arial", 18, ([System.Drawing.FontStyle]::Bold)
    $g.DrawString("SAHUPURAM • ESTD 1972", $fMonoSub, $bGold, $cx, ($cy + 55), $sf)
    $fMonoSub.Dispose()

    # Title Banner Below Emblem
    $fMain = New-Object System.Drawing.Font "Arial", 30, ([System.Drawing.FontStyle]::Bold)
    $g.DrawString("KAMLAVATI HR. SEC. SCHOOL", $fMain, $bWhite, $cx, 570, $sf)
    $fMain.Dispose()

    $fSub = New-Object System.Drawing.Font "Arial", 20, ([System.Drawing.FontStyle]::Bold)
    $g.DrawString("GLOBAL ALUMNI CONNECT", $fSub, $bSky, $cx, 620, $sf)
    $fSub.Dispose()

    $fOrg = New-Object System.Drawing.Font "Arial", 15, ([System.Drawing.FontStyle]::Regular)
    $g.DrawString("Kamlavati Trust & DCW Limited • Sahupuram, Thoothukudi", $fOrg, $bDim, $cx, 665, $sf)
    $fOrg.Dispose()

    $fUrl = New-Object System.Drawing.Font "Arial", 17, ([System.Drawing.FontStyle]::Bold)
    $g.DrawString("https://khss-alumni.pages.dev", $fUrl, $bGold, $cx, 715, $sf)
    $fUrl.Dispose()

    $sf.Dispose()
    $bWhite.Dispose()
    $bGold.Dispose()
    $bSky.Dispose()
    $bDim.Dispose()
    $g.Dispose()

    $bmp.Save($outputPathPng, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Save($outputPathJpg, [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $bmp.Dispose()
    Write-Output "Created High-Res Logo Card: $outputPathPng and $outputPathJpg"
}

# Run All Card Generators
Create-KhssOgPreviewImage "$baseDir\og-preview.png" "$baseDir\og-preview.jpg"
Create-KhssOgPreviewImage "$baseDir\icons\og-preview.png" "$baseDir\icons\og-preview.jpg"

Create-KhssOgSquareImage "$baseDir\og-preview-square.png" "$baseDir\og-preview-square.jpg"
Create-KhssOgSquareImage "$baseDir\icons\og-preview-square.png" "$baseDir\icons\og-preview-square.jpg"

Create-KhssLogoCard "$baseDir\logo-card.png" "$baseDir\logo-card.jpg"
Create-KhssLogoCard "$baseDir\icons\logo-card.png" "$baseDir\icons\logo-card.jpg"
