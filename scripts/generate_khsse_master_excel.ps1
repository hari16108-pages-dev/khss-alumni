# Create KHSSE Alumni Registration Excel Workbook with Interactive Table of Contents
param(
    [string]$OutputPath = "c:\SRIMATHI RADHARANI\SRI RADHA KRSNA\SATHYABAMA\android OS\apps creation\khss\KHSS_Database.xlsx"
)

$ErrorActionPreference = "Stop"

Write-Host "Initializing Excel COM Object..."
$excel = New-Object -ComObject Excel.Application
$excel.Visible = $false
$excel.DisplayAlerts = $false

try {
    $workbook = $excel.Workbooks.Add()
    
    # BGR Color Constants for Excel COM
    $COLOR_NAVY_DARK   = 2758415   # #0F172A (Deep Navy)
    $COLOR_NAVY_HEADER = 9058846   # #1E3A8A (Royal Navy)
    $COLOR_NAVY_ACCENT = 12423450  # #1E40AF
    $COLOR_GOLD_DARK   = 423897    # #D97706
    $COLOR_GOLD_ACCENT = 761589    # #F59E0B
    $COLOR_LIGHT_GOLD  = 13104126  # #FEF3C7
    $COLOR_LIGHT_BLUE  = 16445934  # #E0F2FE
    $COLOR_ZEBRA_LIGHT = 16579320  # #F8FAFC
    $COLOR_BORDER      = 14800331  # #CBD5E1
    $COLOR_BORDER_DARK = 10066329  # #999999
    $COLOR_WHITE       = 16777215  # #FFFFFF
    $COLOR_GREEN_CARD  = 15004386  # Light Emerald
    $COLOR_BLUE_CARD   = 16643297  # Soft Ice Blue

    function Set-NavButton($cell, $targetSheet, $displayText) {
        $cell.Formula = "=HYPERLINK(`"#'$targetSheet'!A1`", `"$displayText`")"
        $cell.Font.Name = "Calibri"
        $cell.Font.Size = 10
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_NAVY_HEADER
        $cell.Font.Underline = $false
        $cell.Interior.Color = $COLOR_LIGHT_GOLD
        $cell.HorizontalAlignment = -4108 # xlCenter
        $cell.VerticalAlignment = -4108
        $cell.Borders.Color = $COLOR_GOLD_DARK
        $cell.Borders.Weight = 2 # xlThin
    }

    # =========================================================================
    # SHEET 1: Table_of_Contents (Master Navigation Hub & Dashboard)
    # =========================================================================
    Write-Host "Creating Sheet 1: Table of Contents..."
    $ws0 = $workbook.Sheets.Item(1)
    $ws0.Name = "Table_of_Contents"

    # Main Header Banner
    $ws0.Range("A1:F1").Merge()
    $ws0.Range("A1").Value2 = "KAMLAVATI HIGHER SECONDARY SCHOOL, SAHUPURAM (DCW) • ALUMNI NETWORK"
    $ws0.Range("A1").Font.Name = "Calibri"
    $ws0.Range("A1").Font.Size = 16
    $ws0.Range("A1").Font.Bold = $true
    $ws0.Range("A1").Font.Color = $COLOR_WHITE
    $ws0.Range("A1").Interior.Color = $COLOR_NAVY_DARK
    $ws0.Range("A1").RowHeight = 35
    $ws0.Range("A1").VerticalAlignment = -4108
    $ws0.Range("A1").HorizontalAlignment = -4108

    # Subtitle Banner
    $ws0.Range("A2:F2").Merge()
    $ws0.Range("A2").Value2 = "Kamlavati Hr. Sec. School Trust & DCW Limited | Principal: Mr. E. Stephen Paulasir, M.Sc., M.A., B.Ed. | Sahupuram, Thoothukudi – 628229"
    $ws0.Range("A2").Font.Name = "Calibri"
    $ws0.Range("A2").Font.Size = 11
    $ws0.Range("A2").Font.Bold = $true
    $ws0.Range("A2").Font.Color = $COLOR_NAVY_DARK
    $ws0.Range("A2").Interior.Color = $COLOR_LIGHT_GOLD
    $ws0.Range("A2").RowHeight = 22
    $ws0.Range("A2").VerticalAlignment = -4108
    $ws0.Range("A2").HorizontalAlignment = -4108

    # Navigation Guide Banner
    $ws0.Range("A3:F3").Merge()
    $ws0.Range("A3").Value2 = "📌 TABLE OF CONTENTS & QUICK ACCESS DASHBOARD — Click any module button below for instant navigation"
    $ws0.Range("A3").Font.Name = "Calibri"
    $ws0.Range("A3").Font.Size = 10
    $ws0.Range("A3").Font.Bold = $true
    $ws0.Range("A3").Font.Color = $COLOR_NAVY_HEADER
    $ws0.Range("A3").Interior.Color = $COLOR_LIGHT_BLUE
    $ws0.Range("A3").RowHeight = 20
    $ws0.Range("A3").VerticalAlignment = -4108
    $ws0.Range("A3").HorizontalAlignment = -4108

    # KPI Summary Cards (Rows 5-6)
    $kpis = @(
        @{ Label = "Total Alumni Roster"; Formula = "=COUNTA('Alumni_Directory'!D6:D350)"; Col = "A:A" },
        @{ Label = "Batches Documented"; Value = "50+ (1972–2026+)"; Col = "B:B" },
        @{ Label = "Available Mentors"; Formula = "=COUNTIF('Alumni_Directory'!T6:T350, `"Yes`")"; Col = "C:C" },
        @{ Label = "Memories & Tributes"; Formula = "=COUNTA('Memories_&_Tributes'!B6:B50)"; Col = "D:D" },
        @{ Label = "Verified Mobile Logins"; Formula = "=COUNTA('Mobile_Auth_Registry'!C6:C200)"; Col = "E:E" },
        @{ Label = "Active Chat Messages"; Formula = "=COUNTA('Chat'!A6:A200)"; Col = "F:F" }
    )

    $ws0.Rows.Item(5).RowHeight = 18
    $ws0.Rows.Item(6).RowHeight = 28

    for ($i = 0; $i -lt $kpis.Length; $i++) {
        $colIdx = $i + 1
        $lblCell = $ws0.Cells.Item(5, $colIdx)
        $lblCell.Value2 = $kpis[$i].Label
        $lblCell.Font.Name = "Calibri"
        $lblCell.Font.Size = 9
        $lblCell.Font.Bold = $true
        $lblCell.Font.Color = $COLOR_NAVY_DARK
        $lblCell.Interior.Color = $COLOR_LIGHT_BLUE
        $lblCell.HorizontalAlignment = -4108
        $lblCell.VerticalAlignment = -4108
        $lblCell.Borders.Color = $COLOR_BORDER

        $valCell = $ws0.Cells.Item(6, $colIdx)
        if ($kpis[$i].Value) {
            $valCell.Value2 = $kpis[$i].Value
        }
        else {
            # Temporary zero placeholder while workbook sheets are being constructed
            # Prevents Excel from inserting external workbook bracket references [1], [2], etc.
            $valCell.Value2 = 0
        }
        $valCell.Font.Name = "Calibri"
        $valCell.Font.Size = 14
        $valCell.Font.Bold = $true
        $valCell.Font.Color = $COLOR_NAVY_HEADER
        $valCell.Interior.Color = $COLOR_WHITE
        $valCell.HorizontalAlignment = -4108
        $valCell.VerticalAlignment = -4108
        $valCell.Borders.Color = $COLOR_BORDER
    }

    # Refresh & Recalculation Control Bar (Row 7)
    $ws0.Range("A7:D7").Merge()
    $ws0.Range("A7").Value2 = "🔄 Dashboard Sync Status: Live Formulas Active (Auto-updating) | Press F9 (Excel) or Ctrl+R (Sheets) to force refresh"
    $ws0.Range("A7").Font.Name = "Calibri"
    $ws0.Range("A7").Font.Size = 9
    $ws0.Range("A7").Font.Italic = $true
    $ws0.Range("A7").Font.Color = $COLOR_NAVY_DARK
    $ws0.Range("A7").Interior.Color = $COLOR_LIGHT_BLUE
    $ws0.Range("A7").VerticalAlignment = -4108
    $ws0.Range("A7").HorizontalAlignment = -4108
    $ws0.Range("A7").Borders.Color = $COLOR_BORDER

    $ws0.Range("E7:F7").Merge()
    $cRefresh = $ws0.Range("E7")
    $cRefresh.Value2 = "🔄 REFRESH TABLE OF CONTENTS"
    $cRefresh.Font.Name = "Calibri"
    $cRefresh.Font.Size = 9.5
    $cRefresh.Font.Bold = $true
    $cRefresh.Font.Color = $COLOR_WHITE
    $cRefresh.Interior.Color = $COLOR_NAVY_HEADER
    $cRefresh.VerticalAlignment = -4108
    $cRefresh.HorizontalAlignment = -4108
    $cRefresh.Borders.Color = $COLOR_GOLD_DARK
    $ws0.Hyperlinks.Add($cRefresh, "", "'Table_of_Contents'!A1", "Click to refresh view", "🔄 REFRESH TABLE OF CONTENTS")
    $ws0.Rows.Item(7).RowHeight = 22

    # Section Title for Navigation Hub (Row 8)
    $ws0.Range("A8:F8").Merge()
    $ws0.Range("A8").Value2 = "📑 MASTER TABLE OF CONTENTS — ALL WORKBOOK MODULES"
    $ws0.Range("A8").Font.Name = "Calibri"
    $ws0.Range("A8").Font.Size = 12
    $ws0.Range("A8").Font.Bold = $true
    $ws0.Range("A8").Font.Color = $COLOR_WHITE
    $ws0.Range("A8").Interior.Color = $COLOR_NAVY_HEADER
    $ws0.Range("A8").RowHeight = 25
    $ws0.Range("A8").VerticalAlignment = -4108
    $ws0.Range("A8").HorizontalAlignment = -4108

    # Navigation Table Headers (Row 9)
    $tocHeaders = @(
        "Module Name",
        "Direct Navigation Link",
        "Module Purpose & Description",
        "Key Data Fields Included",
        "Target Audience",
        "Recommended Quick Actions"
    )
    for ($c = 0; $c -lt $tocHeaders.Length; $c++) {
        $cell = $ws0.Cells.Item(9, $c + 1)
        $cell.Value2 = $tocHeaders[$c]
        $cell.Font.Name = "Calibri"
        $cell.Font.Size = 11
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_WHITE
        $cell.Interior.Color = $COLOR_NAVY_DARK
        $cell.HorizontalAlignment = -4108
        $cell.VerticalAlignment = -4108
        $cell.WrapText = $true
    }
    $ws0.Rows.Item(9).RowHeight = 28

    # Navigation Modules Table Data (Rows 10-15)
    $tocModules = @(
        @{
            Name = "1. Alumni Directory & Master Roster"
            Sheet = "Alumni_Directory"
            BtnText = "👉 Open Alumni Directory"
            Desc = "Comprehensive 23-column master directory of all registered Kamlavati School graduates. Fully searchable & filterable across all streams (Bio-Maths, CS, Commerce, CBSE, Matriculation), years (1972-2026+), and global locations."
            Fields = "Reg ID, Salutation, Full Name, Stream, Batch Year, Era, House/Roll No, Teachers/Mentors, Specialization, Designation, Organization, Sector, City, Country, Email, Phone/WhatsApp, LinkedIn, Mentor Availability, Contributions, Cherished Memory, Status"
            Audience = "Alumni Association Committee, Batch Anchors, Alumni searching for peers"
            Actions = "• Add new registration`n• Filter by Batch/Country`n• Identify willing student mentors"
        },
        @{
            Name = "2. Chronicle of Batches & Coordinators"
            Sheet = "Batches_&_Coordinators"
            BtnText = "👉 Open Batches & Coordinators"
            Desc = "Historical 50+ year chronological legacy (1972–2026+) structured by decade. Highlights school milestones, Atal Tinkering Lab, CBSE integration, and designated batch anchor contacts."
            Fields = "Era / Decade (1970s to 2020s), Graduation Period, Key Academic Programs, Historical Milestones & Focus, Designated Batch Coordinator, Degree & Batch, Contact Channel, Outreach Status"
            Audience = "Batch Coordinators, Class Representatives, Reunion Steering Committee"
            Actions = "• View designated batch anchors`n• Volunteer for unrepresented years`n• Coordinate batch reunions"
        },
        @{
            Name = "3. Memories & Tribute Wall"
            Sheet = "Memories_&_Tributes"
            BtnText = "👉 Open Memories & Tributes"
            Desc = "Open community tribute wall recording cherished memories of Sahupuram campus, cycle rides through DCW colony, sports day on Sahupuram grounds, and tributes to Principal Mr. E. Stephen Paulasir and teachers."
            Fields = "Memory ID, Author Name & Salutation, Graduation Batch & Stream, Current Location (City/Country), Unforgettable Memory / Tribute, Date Posted, Wall Display Status"
            Audience = "All Alumni, Teachers, Students & Staff"
            Actions = "• Read tributes to teachers`n• Submit a fond campus memory`n• Publish approved reminiscences"
        },
        @{
            Name = "4. Mentorship & Giving Back Program"
            Sheet = "Mentorship_Tracks"
            BtnText = "👉 Open Mentorship Tracks"
            Desc = "Structured mentorship streams connecting current Class 10 & 12 students with accomplished alumni leaders across medicine (NEET), engineering (IIT-JEE), commerce/CA, civil services, and study abroad."
            Fields = "Track ID (Medical, Engineering, Commerce/CA, Civil Services, Study Abroad), Mentorship Domain, Target Beneficiaries, Guidance Scope, Mentor Leads, Affiliated Institutions, Status"
            Audience = "Current School Students, Aspiring Professionals, Alumni Mentors"
            Actions = "• Explore active mentorship tracks`n• Connect with track leads`n• Volunteer as a mentor"
        },
        @{
            Name = "5. Principal & School Overview"
            Sheet = "Patron_&_Portal_Overview"
            BtnText = "👉 Open Principal & Overview"
            Desc = "Official school background, Principal Mr. E. Stephen Paulasir's welcome address, Kamlavati Trust & DCW Limited heritage (Estd. 1972), and operating guidelines for managing the Google Drive sheet."
            Fields = "Institution Heritage, Principal Profile, Welcome Invitation Text, Educational Philosophy, Curriculums, Portal Dimensions, Drive Usage Guidelines, Official Contact Email"
            Audience = "General Public, New Registrants, School Administrators"
            Actions = "• Read Principal's welcome letter`n• Review sheet administration tips`n• Access official contact email"
        },
        @{
            Name = "6. Daily Log & Audit Trail"
            Sheet = "Daily_Log"
            BtnText = "👉 Open Daily Log"
            Desc = "Real-time chronological log of administrative actions, alumni directory updates, security credential changes, and system sync events."
            Fields = "Log ID, Timestamp, Operator / Role, Action Category, Target Sheet / Module, Detailed Description & Modifications, Sync Status"
            Audience = "Super Admin (vira), Organizing Committee, System Administrators"
            Actions = "• Review daily database modifications`n• Track alumni directory changes`n• Audit security credential updates"
        },
        @{
            Name = "7. Conference & Universal Chat Archive"
            Sheet = "Chat"
            BtnText = "👉 Open Chat Archive"
            Desc = "Real-time bidirectional message archive of all portal chat channels, batch circles, teacher DMs, voice notes, and video conference in-meeting chat."
            Fields = "Message ID, Timestamp, Channel ID, Room Name, Sender Name, Role/Batch, Phone, Message Content, Type, Media/Duration, Reactions, Status"
            Audience = "All Alumni, Teachers, Conference Participants & Administrators"
            Actions = "• Review real-time chat discussions`n• Archive conference deliberations`n• Audit student-mentor conversations"
        },
        @{
            Name = "8. Mobile Authentication & Identity Registry"
            Sheet = "Mobile_Auth_Registry"
            BtnText = "👉 Open Mobile Registry"
            Desc = "Official register of all verified alumni mobile numbers, country codes, authentication timestamps, and member account bindings."
            Fields = "Auth Log ID, Verified Timestamp, Mobile Number, Country Code, Auth Status, Alumni ID, Full Name, Stream & Batch, Database Sync State"
            Audience = "System Administrators, Organizing Committee & Security Anchors"
            Actions = "• Audit mobile authentications`n• Verify alumni identity bindings`n• Review OTP sync states"
        },
        @{
            Name = "9. Feedback & Community Discussions"
            Sheet = "Feedbacks"
            BtnText = "👉 Open Feedback & Reviews"
            Desc = "Alumni and community feedback registry, 5-star ratings, suggestions, and threaded peer replies synced live from KHSS webapp."
            Fields = "Feedback / Reply ID, Timestamp, Entry Type, Parent ID, Author Name, Role, Alumni ID, Batch & Stream, Rating, Category, Review Content, Upvotes, Status"
            Audience = "All Alumni, Students, Teachers, Principal & Webmaster"
            Actions = "• Review user feedback`n• Monitor platform ratings`n• Engage in threaded discussions"
        }
    )

    $startRowTOC = 10
    for ($i = 0; $i -lt $tocModules.Length; $i++) {
        $rIdx = $startRowTOC + $i
        $mod = $tocModules[$i]
        
        $c1 = $ws0.Cells.Item($rIdx, 1)
        $c1.Value2 = $mod.Name
        $c1.Font.Name = "Calibri"
        $c1.Font.Size = 10
        $c1.Font.Bold = $true
        $c1.Font.Color = $COLOR_NAVY_DARK
        $c1.VerticalAlignment = -4108

        $c2 = $ws0.Cells.Item($rIdx, 2)
        Set-NavButton $c2 $mod.Sheet $mod.BtnText

        $c3 = $ws0.Cells.Item($rIdx, 3)
        $c3.Value2 = $mod.Desc
        $c3.Font.Name = "Calibri"
        $c3.Font.Size = 9.5
        $c3.WrapText = $true
        $c3.VerticalAlignment = -4108

        $c4 = $ws0.Cells.Item($rIdx, 4)
        $c4.Value2 = $mod.Fields
        $c4.Font.Name = "Calibri"
        $c4.Font.Size = 8.5
        $c4.Font.Color = 4737092
        $c4.WrapText = $true
        $c4.VerticalAlignment = -4108

        $c5 = $ws0.Cells.Item($rIdx, 5)
        $c5.Value2 = $mod.Audience
        $c5.Font.Name = "Calibri"
        $c5.Font.Size = 9
        $c5.WrapText = $true
        $c5.VerticalAlignment = -4108

        $c6 = $ws0.Cells.Item($rIdx, 6)
        $c6.Value2 = $mod.Actions
        $c6.Font.Name = "Calibri"
        $c6.Font.Size = 8.5
        $c6.WrapText = $true
        $c6.VerticalAlignment = -4108

        if ($i % 2 -eq 1) {
            $ws0.Range("A$rIdx" + ":A$rIdx").Interior.Color = $COLOR_ZEBRA_LIGHT
            $ws0.Range("C$rIdx" + ":F$rIdx").Interior.Color = $COLOR_ZEBRA_LIGHT
        }
        $ws0.Rows.Item($rIdx).RowHeight = 45
    }

    $tableRangeTOC = $ws0.Range("A9:F" + ($startRowTOC + $tocModules.Length - 1))
    $tableRangeTOC.Borders.Color = $COLOR_BORDER
    $tableRangeTOC.Borders.Weight = 2

    # How-To Guides (Rows 16-22)
    $guideHeaderRow = $startRowTOC + $tocModules.Length + 1
    $ws0.Range("A$guideHeaderRow:F$guideHeaderRow").Merge()
    $ws0.Range("A$guideHeaderRow").Value2 = "💡 QUICK USER GUIDE & FREQUENTLY PERFORMED ACTIONS"
    $ws0.Range("A$guideHeaderRow").Font.Name = "Calibri"
    $ws0.Range("A$guideHeaderRow").Font.Size = 12
    $ws0.Range("A$guideHeaderRow").Font.Bold = $true
    $ws0.Range("A$guideHeaderRow").Font.Color = $COLOR_WHITE
    $ws0.Range("A$guideHeaderRow").Interior.Color = $COLOR_NAVY_HEADER
    $ws0.Range("A$guideHeaderRow").RowHeight = 25
    $ws0.Range("A$guideHeaderRow").VerticalAlignment = -4108
    $ws0.Range("A$guideHeaderRow").HorizontalAlignment = -4108

    $guides = @(
        @{
            Title = "➕ How to Add a New Alumni Record"
            Steps = "1. Click '👉 Open Alumni Directory' above.`n2. Scroll to the bottom of the table to the first available row with ID 'KHSS-NEW-XX'.`n3. Enter Salutation, Full Name, Stream, Batch Year, Current Organization, and Email.`n4. Mark 'Available as Mentor' (Yes/No) and add contributions."
        },
        @{
            Title = "🔍 How to Filter & Search Alumni"
            Steps = "1. Go to 'Alumni_Directory' sheet.`n2. Click the filter dropdown arrow on Row 5 for any column (e.g. 'Batch Year' to view your classmates, 'Country' for overseas alumni, or 'Domain / Sector').`n3. To clear filters, click the filter arrow and select 'Clear Filter'."
        },
        @{
            Title = "🤝 How to Request / Offer Student Mentorship"
            Steps = "1. Click '👉 Open Mentorship Tracks'.`n2. Identify the desired track (Medical NEET, Engineering IIT-JEE, Commerce/CA, Civil Services, Study Abroad).`n3. Check existing mentor leads or connect via their listed email/LinkedIn profile.`n4. To volunteer as a mentor, add your details under the designated track."
        },
        @{
            Title = "🌐 Live Sync with Web Portal & Drive"
            Steps = "1. This sheet is hosted live in your Google Drive 'My Drive > VIRA > Apps > Databases > Alumni > KHSS' folder.`n2. Any edits made here are automatically saved in the cloud and accessible to your committee.`n3. Web portal users can export fresh CSVs at any time from the online directory."
        },
        @{
            Title = "🔄 How to Refresh Table of Contents & Metrics"
            Steps = "1. Automatic Sync: Google Sheets & Excel recalculate all formulas automatically in real time whenever data changes in other sheets.`n2. Instant Browser / Cloud Refresh: Press 'Ctrl + R' (Windows) or 'Cmd + R' (Mac) to reload Google Sheets and refresh all cloud cache.`n3. Excel Desktop Recalculation: Press 'F9' or go to 'Formulas' > 'Calculate Now'."
        }
    )

    $guideStartRow = $guideHeaderRow + 1
    for ($g = 0; $g -lt $guides.Length; $g++) {
        $curR = $guideStartRow + $g
        $gd = $guides[$g]

        $ws0.Range("A$curR:B$curR").Merge()
        $cTitle = $ws0.Cells.Item($curR, 1)
        $cTitle.Value2 = $gd.Title
        $cTitle.Font.Name = "Calibri"
        $cTitle.Font.Size = 10
        $cTitle.Font.Bold = $true
        $cTitle.Font.Color = $COLOR_NAVY_DARK
        $cTitle.Interior.Color = $COLOR_LIGHT_GOLD
        $cTitle.VerticalAlignment = -4108

        $ws0.Range("C$curR:F$curR").Merge()
        $cSteps = $ws0.Cells.Item($curR, 3)
        $cSteps.Value2 = $gd.Steps
        $cSteps.Font.Name = "Calibri"
        $cSteps.Font.Size = 9.5
        $cSteps.WrapText = $true
        $cSteps.VerticalAlignment = -4108

        $ws0.Rows.Item($curR).RowHeight = 42
    }

    $guideRange = $ws0.Range("A$guideHeaderRow:F" + ($guideStartRow + $guides.Length - 1))
    $guideRange.Borders.Color = $COLOR_BORDER
    $guideRange.Borders.Weight = 2

    # Quick Cloud Links (Rows 23-25)
    $linksHeaderRow = $guideStartRow + $guides.Length + 1
    $ws0.Range("A$linksHeaderRow:F$linksHeaderRow").Merge()
    $ws0.Range("A$linksHeaderRow").Value2 = "🔗 QUICK CLOUD LINKS & CONTACTS"
    $ws0.Range("A$linksHeaderRow").Font.Name = "Calibri"
    $ws0.Range("A$linksHeaderRow").Font.Size = 12
    $ws0.Range("A$linksHeaderRow").Font.Bold = $true
    $ws0.Range("A$linksHeaderRow").Font.Color = $COLOR_WHITE
    $ws0.Range("A$linksHeaderRow").Interior.Color = $COLOR_NAVY_HEADER
    $ws0.Range("A$linksHeaderRow").RowHeight = 25
    $ws0.Range("A$linksHeaderRow").VerticalAlignment = -4108
    $ws0.Range("A$linksHeaderRow").HorizontalAlignment = -4108

    $linkRow = $linksHeaderRow + 1
    $ws0.Cells.Item($linkRow, 1).Value2 = "Live Master Database:"
    $ws0.Cells.Item($linkRow, 1).Font.Bold = $true
    $ws0.Cells.Item($linkRow, 2).Value2 = "📊 Open KHSS_Database in Google Sheets"
    $ws0.Cells.Item($linkRow, 2).Font.Bold = $true
    $ws0.Cells.Item($linkRow, 2).Font.Color = $COLOR_NAVY_HEADER

    $ws0.Cells.Item($linkRow, 3).Value2 = "Principal Email & Phone:"
    $ws0.Cells.Item($linkRow, 3).Font.Bold = $true
    $ws0.Cells.Item($linkRow, 4).Value2 = "📧 kamlavati72@yahoo.com (+91 94899 36133 / 04639-280227)"

    $ws0.Cells.Item($linkRow, 5).Value2 = "Official School Website:"
    $ws0.Cells.Item($linkRow, 5).Font.Bold = $true
    $ws0.Cells.Item($linkRow, 6).Value2 = "🏫 https://khsse.com/"

    $ws0.Rows.Item($linkRow).RowHeight = 25

    # Column Widths for TOC
    $ws0.Columns.Item(1).ColumnWidth = 28
    $ws0.Columns.Item(2).ColumnWidth = 26
    $ws0.Columns.Item(3).ColumnWidth = 38
    $ws0.Columns.Item(4).ColumnWidth = 32
    $ws0.Columns.Item(5).ColumnWidth = 26
    $ws0.Columns.Item(6).ColumnWidth = 30

    # =========================================================================
    # SHEET 2: Alumni_Directory (Master Alumni Registration & Directory)
    # =========================================================================
    Write-Host "Creating Sheet 2: Alumni Directory & Registrations..."
    $ws1 = $workbook.Sheets.Add([System.Reflection.Missing]::Value, $ws0)
    $ws1.Name = "Alumni_Directory"

    # Title Banner
    $ws1.Range("A1:W1").Merge()
    $ws1.Range("A1").Value2 = "KHSSE • ALUMNI REGISTRATION & DIRECTORY DATABASE"
    $ws1.Range("A1").Font.Name = "Calibri"
    $ws1.Range("A1").Font.Size = 16
    $ws1.Range("A1").Font.Bold = $true
    $ws1.Range("A1").Font.Color = $COLOR_WHITE
    $ws1.Range("A1").Interior.Color = $COLOR_NAVY_DARK
    $ws1.Range("A1").RowHeight = 35
    $ws1.Range("A1").VerticalAlignment = -4108
    $ws1.Range("A1").HorizontalAlignment = -4108

    # Subtitle Banner
    $ws1.Range("A2:W2").Merge()
    $ws1.Range("A2").Value2 = "Kamlavati Hr. Sec. School Trust & DCW Limited | Principal: Mr. E. Stephen Paulasir, M.Sc., M.A., B.Ed. | Sahupuram, Thoothukudi – 628229"
    $ws1.Range("A2").Font.Name = "Calibri"
    $ws1.Range("A2").Font.Size = 11
    $ws1.Range("A2").Font.Bold = $true
    $ws1.Range("A2").Font.Color = $COLOR_NAVY_DARK
    $ws1.Range("A2").Interior.Color = $COLOR_LIGHT_GOLD
    $ws1.Range("A2").RowHeight = 22
    $ws1.Range("A2").VerticalAlignment = -4108
    $ws1.Range("A2").HorizontalAlignment = -4108

    # Navigation Return Button & Tip
    $ws1.Range("A3:C3").Merge()
    $cBack1 = $ws1.Range("A3")
    Set-NavButton $cBack1 "Table_of_Contents" "🔙 Back to Table of Contents"
    $ws1.Range("D3:W3").Merge()
    $ws1.Range("D3").Value2 = "💡 Tip: Use the column filter dropdowns on Row 5 to quickly search by Batch Year, Stream, Country, or Mentor availability."
    $ws1.Range("D3").Font.Name = "Calibri"
    $ws1.Range("D3").Font.Size = 9.5
    $ws1.Range("D3").Font.Italic = $true
    $ws1.Range("D3").Font.Color = $COLOR_NAVY_DARK
    $ws1.Range("D3").Interior.Color = $COLOR_LIGHT_BLUE
    $ws1.Range("D3").VerticalAlignment = -4108
    $ws1.Rows.Item(3).RowHeight = 24

    # Table Column Headers (Row 5)
    $headers1 = @(
        "Registration ID",
        "Date Registered",
        "Salutation",
        "Full Name",
        "Curriculum Stream at Kamlavati",
        "Batch Year",
        "Era / Decade",
        "School House / Roll No",
        "Beloved Teachers / Mentors",
        "Highlights / Specialization",
        "Current Designation",
        "Organization / Company",
        "Domain / Sector",
        "City",
        "State / Province",
        "Country",
        "Email Address",
        "Phone / WhatsApp",
        "LinkedIn Profile",
        "Available as Mentor",
        "Contributions Volunteered",
        "Fond Memory / Message to Teachers",
        "Status"
    )

    for ($col = 0; $col -lt $headers1.Length; $col++) {
        $cell = $ws1.Cells.Item(5, $col + 1)
        $cell.Value2 = $headers1[$col]
        $cell.Font.Name = "Calibri"
        $cell.Font.Size = 11
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_WHITE
        $cell.Interior.Color = $COLOR_NAVY_HEADER
        $cell.HorizontalAlignment = -4108
        $cell.VerticalAlignment = -4108
        $cell.WrapText = $true
    }
    $ws1.Rows.Item(5).RowHeight = 28

    # Data Rows: Ingest all 65 alumni from khss_seed_alumni.json
    $jsonPath = "c:\SRIMATHI RADHARANI\SRI RADHA KRSNA\SATHYABAMA\android OS\apps creation\khss\khss_seed_alumni.json"
    $seedItems = Get-Content -Raw -Path $jsonPath -Encoding utf8 | ConvertFrom-Json

    $startRowAlumni = 6
    for ($r = 0; $r -lt $seedItems.Count; $r++) {
        $curR = $startRowAlumni + $r
        $item = $seedItems[$r]
        $decade = "$([math]::Floor($item.batchYear / 10) * 10)s Cohort"
        $contrib = if ($item.contributions) { $item.contributions -join "; " } else { "General Support" }
        $isContrib = if ($item.contributions -and $item.contributions.Count -gt 0) { "Yes" } else { "No" }

        $rowValues = @(
            [string]$item.id,
            "15-11-2026",
            [string]$item.salutation,
            [string]$item.fullName,
            [string]$item.degree,
            [string]$item.batchYear,
            $decade,
            [string]$item.rollNo,
            [string]$item.mentorName,
            [string]$item.specialization,
            [string]$item.currentDesignation,
            [string]$item.organization,
            [string]$item.sector,
            [string]$item.city,
            [string]$item.state,
            [string]$item.country,
            [string]$item.email,
            [string]$item.phone,
            [string]$item.linkedin,
            $isContrib,
            $contrib,
            [string]$item.memoriesNote,
            "Verified Active"
        )

        for ($c = 0; $c -lt $rowValues.Length; $c++) {
            $ws1.Cells.Item($curR, $c + 1).Value2 = $rowValues[$c]
        }

        # Zebra striping
        if ($r % 2 -eq 1) {
            $ws1.Range("A$curR:W$curR").Interior.Color = $COLOR_ZEBRA_LIGHT
        }
        $ws1.Rows.Item($curR).RowHeight = 22
    }

    # Add 5 blank template rows for future registrations
    for ($b = 0; $b -lt 5; $b++) {
        $bRow = $startRowAlumni + $seedItems.Count + $b
        $ws1.Cells.Item($bRow, 1).Value2 = "KHSS-NEW-$($b + 1)"
        $ws1.Cells.Item($bRow, 2).Value2 = "Pending"
        $ws1.Cells.Item($bRow, 23).Value2 = "Awaiting Verification"
        $ws1.Range("A$bRow:W$bRow").Font.Italic = $true
        $ws1.Range("A$bRow:W$bRow").Font.Color = 8421504
        $ws1.Rows.Item($bRow).RowHeight = 20
    }

    $lastAlumniRow = $startRowAlumni + $seedItems.Count + 4
    $alumniRange = $ws1.Range("A5:W$lastAlumniRow")
    $alumniRange.Borders.Color = $COLOR_BORDER
    $alumniRange.AutoFilter(1) | Out-Null

    # Auto-fit columns with sensible bounds
    for ($c = 1; $c -le 23; $c++) {
        $ws1.Columns.Item($c).AutoFit() | Out-Null
        if ($ws1.Columns.Item($c).ColumnWidth -lt 12) { $ws1.Columns.Item($c).ColumnWidth = 12 }
        if ($ws1.Columns.Item($c).ColumnWidth -gt 45) { $ws1.Columns.Item($c).ColumnWidth = 45 }
    }

    # =========================================================================
    # SHEET 3: Batches_&_Coordinators
    # =========================================================================
    Write-Host "Creating Sheet 3: Batches & Coordinators..."
    $ws2 = $workbook.Sheets.Add([System.Reflection.Missing]::Value, $ws1)
    $ws2.Name = "Batches_&_Coordinators"

    $ws2.Range("A1:H1").Merge()
    $ws2.Range("A1").Value2 = "OVER FIFTY YEARS OF KAMLAVATI SCHOOL LEGACY (1972 – 2026+)"
    $ws2.Range("A1").Font.Name = "Calibri"
    $ws2.Range("A1").Font.Size = 14
    $ws2.Range("A1").Font.Bold = $true
    $ws2.Range("A1").Font.Color = $COLOR_WHITE
    $ws2.Range("A1").Interior.Color = $COLOR_NAVY_DARK
    $ws2.Range("A1").RowHeight = 32
    $ws2.Range("A1").VerticalAlignment = -4108
    $ws2.Range("A1").HorizontalAlignment = -4108

    $ws2.Range("A2:H2").Merge()
    $ws2.Range("A2").Value2 = "Decade Chronicle, Academic Programs, Infrastructure Milestones & Designated Batch Anchors"
    $ws2.Range("A2").Font.Name = "Calibri"
    $ws2.Range("A2").Font.Size = 10.5
    $ws2.Range("A2").Font.Bold = $true
    $ws2.Range("A2").Font.Color = $COLOR_NAVY_DARK
    $ws2.Range("A2").Interior.Color = $COLOR_LIGHT_GOLD
    $ws2.Range("A2").RowHeight = 22
    $ws2.Range("A2").VerticalAlignment = -4108
    $ws2.Range("A2").HorizontalAlignment = -4108

    $ws2.Range("A3:B3").Merge()
    $cBack2 = $ws2.Range("A3")
    Set-NavButton $cBack2 "Table_of_Contents" "🔙 Back to Table of Contents"
    $ws2.Range("C3:H3").Merge()
    $ws2.Range("C3").Value2 = "💡 Reference: Historical milestones and designated batch coordinators across five decades of Kamlavati alumni."
    $ws2.Range("C3").Font.Name = "Calibri"
    $ws2.Range("C3").Font.Size = 9.5
    $ws2.Range("C3").Font.Italic = $true
    $ws2.Range("C3").Font.Color = $COLOR_NAVY_DARK
    $ws2.Range("C3").Interior.Color = $COLOR_LIGHT_BLUE
    $ws2.Range("C3").VerticalAlignment = -4108
    $ws2.Rows.Item(3).RowHeight = 24

    $headers2 = @(
        "Era / Decade",
        "Graduation Period",
        "Key Academic Programs & Wings",
        "Historical Milestones & Focus",
        "Designated Batch Coordinator",
        "Stream & Batch",
        "Contact Channel",
        "Outreach Status"
    )

    for ($col = 0; $col -lt $headers2.Length; $col++) {
        $cell = $ws2.Cells.Item(5, $col + 1)
        $cell.Value2 = $headers2[$col]
        $cell.Font.Name = "Calibri"
        $cell.Font.Size = 11
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_WHITE
        $cell.Interior.Color = $COLOR_NAVY_HEADER
        $cell.HorizontalAlignment = -4108
        $cell.VerticalAlignment = -4108
        $cell.WrapText = $true
    }
    $ws2.Rows.Item(5).RowHeight = 28

    $batchesData = @(
        @("1970s Pioneers", "1972 – 1979", "Matriculation, High School (SSLC), Primary & Middle School", "Establishment of Kamlavati School in 1972 by Kamlavati Hr. Sec. School Trust & DCW Ltd; early batches, setting up basic classrooms, green playground, and library in Sahupuram.", "R. Shanmugam & S. Kalyanasundaram", "1976 & 1979 Matric", "shanmugam.khss76@gmail.com", "Active & Engaged"),
        @("1980s Visionaries", "1980 – 1989", "Higher Secondary (+2) State Board (Bio-Maths, Pure Science, Commerce)", "Upgraded to full-fledged Higher Secondary School; establishment of state-of-the-art Physics, Chemistry, and Biology laboratories; excellence in sports and board exams.", "Dr. K. Senthil Nathan & M. Ramasubramanian", "1983 & 1987 HSC Science", "ramasubramanian.m@dcwltd.com", "Active & Engaged"),
        @("1990s Innovators", "1990 – 1999", "Higher Secondary (Bio-Maths, Computer Science, Commerce), Matriculation", "Launch of Computer Science stream; district and state-level ranks in HSC examinations; active NCC, Scouts & Guides, and sports championships.", "Mr. S. Veerabagu & P. Senthil Arumugam", "1998 & 1994 HSC", "veerabagu@u.nus.edu", "Active & Engaged"),
        @("2000s Millennium", "2000 – 2009", "Higher Secondary State Board & CBSE Stream Integration", "Introduction of CBSE curriculum alongside Matriculation; modern school auditorium, digital audio-visual classrooms, and expansive alumni placements in tech and medicine.", "K. Muthukrishnan & Dr. Deepa Sundar", "2003 CS & 2006 Bio-Maths", "muthukrishnan@meta.com", "Active & Engaged"),
        @("2010s Transformers", "2010 – 2019", "CBSE & Matriculation / Higher Secondary", "Establishment of Atal Tinkering Lab (ATL) for robotics, IoT, and AI; ISO 21001 / EOMS international educational quality certification; regional sports dominance.", "S. Vigneshwaran & M. Priyadarshini", "2012 CBSE & 2016 HSC", "vignesh.ai@gmail.com", "Active & Engaged"),
        @("2020s Gen-Next", "2020 – 2026+", "CBSE & State Board Higher Secondary", "Golden Jubilee (1972–2022) celebrations; smart hybrid classrooms, AI-enhanced learning, and launch of the Global KHSSE Alumni Connect platform.", "A. Mohamed Ashiq & S. Kaviya", "2021 CBSE & 2024 HSC", "ashiq.iitm@gmail.com", "Active & Engaged")
    )

    for ($r = 0; $r -lt $batchesData.Count; $r++) {
        $curR = 6 + $r
        for ($c = 0; $c -lt $batchesData[$r].Length; $c++) {
            $ws2.Cells.Item($curR, $c + 1).Value2 = $batchesData[$r][$c]
        }
        if ($r % 2 -eq 1) {
            $ws2.Range("A$curR:H$curR").Interior.Color = $COLOR_ZEBRA_LIGHT
        }
        $ws2.Rows.Item($curR).RowHeight = 40
    }
    $ws2.Range("A5:H" + (5 + $batchesData.Count)).Borders.Color = $COLOR_BORDER

    for ($c = 1; $c -le 8; $c++) {
        $ws2.Columns.Item($c).AutoFit() | Out-Null
        if ($ws2.Columns.Item($c).ColumnWidth -lt 14) { $ws2.Columns.Item($c).ColumnWidth = 14 }
        if ($ws2.Columns.Item($c).ColumnWidth -gt 45) { $ws2.Columns.Item($c).ColumnWidth = 45 }
    }

    # =========================================================================
    # SHEET 4: Memories_&_Tributes
    # =========================================================================
    Write-Host "Creating Sheet 4: Memories & Tributes..."
    $ws3 = $workbook.Sheets.Add([System.Reflection.Missing]::Value, $ws2)
    $ws3.Name = "Memories_&_Tributes"

    $ws3.Range("A1:G1").Merge()
    $ws3.Range("A1").Value2 = "KAMLAVATI SAHUPURAM NOSTALGIA & MEMORY WALL"
    $ws3.Range("A1").Font.Name = "Calibri"
    $ws3.Range("A1").Font.Size = 14
    $ws3.Range("A1").Font.Bold = $true
    $ws3.Range("A1").Font.Color = $COLOR_WHITE
    $ws3.Range("A1").Interior.Color = $COLOR_NAVY_DARK
    $ws3.Range("A1").RowHeight = 32
    $ws3.Range("A1").VerticalAlignment = -4108
    $ws3.Range("A1").HorizontalAlignment = -4108

    $ws3.Range("A2:G2").Merge()
    $ws3.Range("A2").Value2 = "Cherished Reminiscences, Tributes to Principal Mr. E. Stephen Paulasir & Teachers, and School Heritage"
    $ws3.Range("A2").Font.Name = "Calibri"
    $ws3.Range("A2").Font.Size = 10.5
    $ws3.Range("A2").Font.Bold = $true
    $ws3.Range("A2").Font.Color = $COLOR_NAVY_DARK
    $ws3.Range("A2").Interior.Color = $COLOR_LIGHT_GOLD
    $ws3.Range("A2").RowHeight = 22
    $ws3.Range("A2").VerticalAlignment = -4108
    $ws3.Range("A2").HorizontalAlignment = -4108

    $ws3.Range("A3:B3").Merge()
    $cBack3 = $ws3.Range("A3")
    Set-NavButton $cBack3 "Table_of_Contents" "🔙 Back to Table of Contents"
    $ws3.Range("C3:G3").Merge()
    $ws3.Range("C3").Value2 = "💡 Reference: Memoirs, campus stories, sports day celebrations, and teacher tributes from all batches."
    $ws3.Range("C3").Font.Name = "Calibri"
    $ws3.Range("C3").Font.Size = 9.5
    $ws3.Range("C3").Font.Italic = $true
    $ws3.Range("C3").Font.Color = $COLOR_NAVY_DARK
    $ws3.Range("C3").Interior.Color = $COLOR_LIGHT_BLUE
    $ws3.Range("C3").VerticalAlignment = -4108
    $ws3.Rows.Item(3).RowHeight = 24

    $headers3 = @(
        "Memory ID",
        "Author Name & Salutation",
        "Graduation Batch & Stream",
        "Current Location (City/Country)",
        "Unforgettable Memory / Tribute to Teachers",
        "Date Posted",
        "Wall Display Status"
    )

    for ($col = 0; $col -lt $headers3.Length; $col++) {
        $cell = $ws3.Cells.Item(5, $col + 1)
        $cell.Value2 = $headers3[$col]
        $cell.Font.Name = "Calibri"
        $cell.Font.Size = 11
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_WHITE
        $cell.Interior.Color = $COLOR_NAVY_HEADER
        $cell.HorizontalAlignment = -4108
        $cell.VerticalAlignment = -4108
        $cell.WrapText = $true
    }
    $ws3.Rows.Item(5).RowHeight = 28

    $memoriesData = @(
        @("MEM-001", "Mr. Veerabagu S", "1998 Higher Secondary - Bio-Maths", "Chennai, India", "Heartfelt gratitude to Principal Mr. E. Stephen Paulasir and our dedicated teachers at Kamlavati. Proud to reconnect with our Sahupuram schoolmates across the globe through this portal!", "15-11-2026", "Published Active"),
        @("MEM-002", "Dr. K. Senthil Nathan", "1983 Higher Secondary - Science", "Tirunelveli, India", "Riding our bicycles through the lush coconut groves and green avenues of DCW township to school every morning remains an unforgettable treasure. The moral values and scientific discipline taught at Kamlavati shaped my entire medical career.", "15-11-2026", "Published Active"),
        @("MEM-003", "S. Karthikeyan", "1994 Higher Secondary - Computer Science", "Seattle, USA", "Our annual sports day on the sprawling Sahupuram playground with the march past, athletic meets, and cheering for Thamirabarani, Cauvery, Yamuna, and Ganga houses! The energy was electrifying. Proud Kamlavati alumnus.", "15-11-2026", "Published Active"),
        @("MEM-004", "Dr. Preetha Sundararajan", "1999 Higher Secondary - Bio-Maths", "London, UK", "Our biology and chemistry teachers were phenomenal. They spent endless extra hours preparing us for state-level entrance exams and instilled a genuine wonder for science. Endless salutations to our teachers!", "15-11-2026", "Published Active"),
        @("MEM-005", "M. Ramasubramanian", "1978 Matriculation High School", "Sahupuram, India", "One of the early batches of Kamlavati School in the 1970s. Remembering our founding trustees, DCW engineers, and teachers who treated every student like their own child. Seeing our school celebrate 50+ golden years brings tears of pride.", "15-11-2026", "Published Active"),
        @("MEM-006", "K. Anand", "2014 CBSE Senior Secondary", "Bengaluru, India", "Working in the Atal Tinkering Lab (ATL) on robotics and IoT projects during school days sparked my fascination for technology. Today as an AI engineer, I owe everything to Kamlavati.", "15-11-2026", "Published Active")
    )

    for ($r = 0; $r -lt $memoriesData.Count; $r++) {
        $curR = 6 + $r
        for ($c = 0; $c -lt $memoriesData[$r].Length; $c++) {
            $ws3.Cells.Item($curR, $c + 1).Value2 = $memoriesData[$r][$c]
        }
        if ($r % 2 -eq 1) {
            $ws3.Range("A$curR:G$curR").Interior.Color = $COLOR_ZEBRA_LIGHT
        }
        $ws3.Rows.Item($curR).RowHeight = 45
    }
    $ws3.Range("A5:G" + (5 + $memoriesData.Count)).Borders.Color = $COLOR_BORDER

    for ($c = 1; $c -le 7; $c++) {
        $ws3.Columns.Item($c).AutoFit() | Out-Null
        if ($ws3.Columns.Item($c).ColumnWidth -lt 14) { $ws3.Columns.Item($c).ColumnWidth = 14 }
        if ($ws3.Columns.Item($c).ColumnWidth -gt 50) { $ws3.Columns.Item($c).ColumnWidth = 50 }
    }

    # =========================================================================
    # SHEET 5: Mentorship_Tracks
    # =========================================================================
    Write-Host "Creating Sheet 5: Mentorship Tracks..."
    $ws4 = $workbook.Sheets.Add([System.Reflection.Missing]::Value, $ws3)
    $ws4.Name = "Mentorship_Tracks"

    $ws4.Range("A1:G1").Merge()
    $ws4.Range("A1").Value2 = "KHSSE STUDENT MENTORSHIP & GIVING BACK INITIATIVE"
    $ws4.Range("A1").Font.Name = "Calibri"
    $ws4.Range("A1").Font.Size = 14
    $ws4.Range("A1").Font.Bold = $true
    $ws4.Range("A1").Font.Color = $COLOR_WHITE
    $ws4.Range("A1").Interior.Color = $COLOR_NAVY_DARK
    $ws4.Range("A1").RowHeight = 32
    $ws4.Range("A1").VerticalAlignment = -4108
    $ws4.Range("A1").HorizontalAlignment = -4108

    $ws4.Range("A2:G2").Merge()
    $ws4.Range("A2").Value2 = "Guidance Tracks for Current Class 10 & 12 Students, Medical Aspirants, Engineering Scholars & Graduates"
    $ws4.Range("A2").Font.Name = "Calibri"
    $ws4.Range("A2").Font.Size = 10.5
    $ws4.Range("A2").Font.Bold = $true
    $ws4.Range("A2").Font.Color = $COLOR_NAVY_DARK
    $ws4.Range("A2").Interior.Color = $COLOR_LIGHT_GOLD
    $ws4.Range("A2").RowHeight = 22
    $ws4.Range("A2").VerticalAlignment = -4108
    $ws4.Range("A2").HorizontalAlignment = -4108

    $ws4.Range("A3:B3").Merge()
    $cBack4 = $ws4.Range("A3")
    Set-NavButton $cBack4 "Table_of_Contents" "🔙 Back to Table of Contents"
    $ws4.Range("C3:G3").Merge()
    $ws4.Range("C3").Value2 = "💡 Reference: Structured mentorship programs connecting current school students with alumni mentors."
    $ws4.Range("C3").Font.Name = "Calibri"
    $ws4.Range("C3").Font.Size = 9.5
    $ws4.Range("C3").Font.Italic = $true
    $ws4.Range("C3").Font.Color = $COLOR_NAVY_DARK
    $ws4.Range("C3").Interior.Color = $COLOR_LIGHT_BLUE
    $ws4.Range("C3").VerticalAlignment = -4108
    $ws4.Rows.Item(3).RowHeight = 24

    $headers4 = @(
        "Track ID",
        "Mentorship Domain",
        "Target Beneficiaries",
        "Guidance Scope & Focus",
        "Lead Alumni Mentors",
        "Affiliated Institutions",
        "Track Status"
    )

    for ($col = 0; $col -lt $headers4.Length; $col++) {
        $cell = $ws4.Cells.Item(5, $col + 1)
        $cell.Value2 = $headers4[$col]
        $cell.Font.Name = "Calibri"
        $cell.Font.Size = 11
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_WHITE
        $cell.Interior.Color = $COLOR_NAVY_HEADER
        $cell.HorizontalAlignment = -4108
        $cell.VerticalAlignment = -4108
        $cell.WrapText = $true
    }
    $ws4.Rows.Item(5).RowHeight = 28

    $mentorshipTracksData = @(
        @("TRACK-MED", "Medical & Healthcare (NEET UG)", "Class 11 & 12 Bio-Maths Students", "NEET UG test series, MMC/Stanley/CMC Vellore counseling, clinical shadowing, and medical exam revision strategies.", "Dr. K. Senthil Nathan, Dr. Preetha Sundararajan, Dr. Deepa Sundar, Dr. C. Jayaprakash", "Apollo Hospitals, CMC Vellore, MMC, Stanley", "Active & Enrolling"),
        @("TRACK-ENG", "Engineering & Tech (IIT-JEE)", "Class 11 & 12 CS & Maths Students", "JEE Main & Advanced problem solving, NIT Trichy & Anna University counseling, Atal Tinkering Lab robotics, and coding bootcamps.", "S. Karthikeyan, K. Murugesan, A. Mohamed Ashiq, S. Vigneshwaran", "Microsoft, Google, IIT Madras, NIT Trichy", "Active & Enrolling"),
        @("TRACK-COM", "Commerce, CA & Banking", "Class 11 & 12 Commerce Students", "CA Foundation & Intermediate preparation, CMA, CS, Big 4 corporate finance interviews, and retail banking roadmaps.", "V. Lakshmi Narayanan, S. Rajesh, V. Radhika, K. Selvakumar", "EY, Deloitte, HDFC Bank, Standard Chartered", "Active & Enrolling"),
        @("TRACK-CIV", "Civil Services (UPSC & TNPSC)", "All School Streams & Graduates", "UPSC Civil Services (IAS/IPS), TNPSC Group 1, and defense services examination roadmaps and interview preparation.", "A. Saravanan, E. Praveen Kumar, M. Karthik", "Govt of Tamil Nadu, Tamil Nadu Police Service", "Active & Enrolling"),
        @("TRACK-ABR", "Study Abroad & Global Careers", "Graduating Seniors & Alumni", "GRE, TOEFL, statement of purpose (SOP) reviews, foreign university admissions, and international scholarships.", "Dr. Priyadarshini, B. Lavanya, R. Venkatesh, T. Balamurugan", "Pfizer USA, Netflix USA, AWS Australia, TCS Singapore", "Active & Enrolling")
    )

    for ($r = 0; $r -lt $mentorshipTracksData.Count; $r++) {
        $curR = 6 + $r
        for ($c = 0; $c -lt $mentorshipTracksData[$r].Length; $c++) {
            $ws4.Cells.Item($curR, $c + 1).Value2 = $mentorshipTracksData[$r][$c]
        }
        if ($r % 2 -eq 1) {
            $ws4.Range("A$curR:G$curR").Interior.Color = $COLOR_ZEBRA_LIGHT
        }
        $ws4.Rows.Item($curR).RowHeight = 45
    }
    $ws4.Range("A5:G" + (5 + $mentorshipTracksData.Count)).Borders.Color = $COLOR_BORDER

    for ($c = 1; $c -le 7; $c++) {
        $ws4.Columns.Item($c).AutoFit() | Out-Null
        if ($ws4.Columns.Item($c).ColumnWidth -lt 14) { $ws4.Columns.Item($c).ColumnWidth = 14 }
        if ($ws4.Columns.Item($c).ColumnWidth -gt 50) { $ws4.Columns.Item($c).ColumnWidth = 50 }
    }

    # =========================================================================
    # SHEET 6: Patron_&_Portal_Overview
    # =========================================================================
    Write-Host "Creating Sheet 6: Principal & Portal Overview..."
    $ws5 = $workbook.Sheets.Add([System.Reflection.Missing]::Value, $ws4)
    $ws5.Name = "Patron_&_Portal_Overview"

    $ws5.Range("A1:E1").Merge()
    $ws5.Range("A1").Value2 = "KAMLAVATI HIGHER SECONDARY SCHOOL (KHSSE) • ALUMNI OVERVIEW"
    $ws5.Range("A1").Font.Name = "Calibri"
    $ws5.Range("A1").Font.Size = 16
    $ws5.Range("A1").Font.Bold = $true
    $ws5.Range("A1").Font.Color = $COLOR_WHITE
    $ws5.Range("A1").Interior.Color = $COLOR_NAVY_DARK
    $ws5.Range("A1").RowHeight = 35
    $ws5.Range("A1").VerticalAlignment = -4108
    $ws5.Range("A1").HorizontalAlignment = -4108

    $ws5.Range("A2:E2").Merge()
    $ws5.Range("A2").Value2 = "Sahupuram, Arumuganeri, Thoothukudi District, Tamil Nadu – 628229 | Estd. 1972"
    $ws5.Range("A2").Font.Name = "Calibri"
    $ws5.Range("A2").Font.Size = 11
    $ws5.Range("A2").Font.Bold = $true
    $ws5.Range("A2").Font.Color = $COLOR_NAVY_DARK
    $ws5.Range("A2").Interior.Color = $COLOR_LIGHT_GOLD
    $ws5.Range("A2").RowHeight = 22
    $ws5.Range("A2").VerticalAlignment = -4108
    $ws5.Range("A2").HorizontalAlignment = -4108

    $ws5.Range("A3").Merge()
    $cBack5 = $ws5.Range("A3")
    Set-NavButton $cBack5 "Table_of_Contents" "🔙 Back to Table of Contents"
    $ws5.Range("B3:E3").Merge()
    $ws5.Range("B3").Value2 = "💡 Reference: Historical notes, Principal's vision, and administrative instructions for KHSSE Committee."
    $ws5.Range("B3").Font.Name = "Calibri"
    $ws5.Range("B3").Font.Size = 9.5
    $ws5.Range("B3").Font.Italic = $true
    $ws5.Range("B3").Font.Color = $COLOR_NAVY_DARK
    $ws5.Range("B3").Interior.Color = $COLOR_LIGHT_BLUE
    $ws5.Range("B3").VerticalAlignment = -4108
    $ws5.Rows.Item(3).RowHeight = 24

    $overviewData = @(
        @("Institution", "Kamlavati Higher Secondary School (KHSSE)", "Established in 1972 (50+ Golden Years of Heritage)"),
        @("Campus Location", "Sahupuram, Arumuganeri, Thoothukudi District, Tamil Nadu – 628229", "Nestled in the lush green DCW township"),
        @("School Management", "Kamlavati Higher Secondary School Trust & DCW Limited", "Dedicated welfare initiative supporting quality holistic education"),
        @("Principal & Patron", "Mr. E. Stephen Paulasir, M.Sc., M.A., B.Ed.", "Principal, Kamlavati Higher Secondary School (Email: kamlavati72@yahoo.com, Phone: +91 94899 36133 / 04639-280227)"),
        @("Special Invitation", "A Heartfelt Welcome to All Batches of Kamlavati Hr. Sec. School Alumni from Principal Mr. E. Stephen Paulasir and the Management. Join our Global Network!", "Special invite banner shown across portal"),
        @("Principal's Vision", "'School is not merely a place of textbooks and exams; it is where our character was sculpted, where lifelong friendships were forged on the Sahupuram playground, and where we learned to dream without boundaries. Let this portal be the bridge that brings every Kamlavati schoolmate back together.'", "Message of affection & welcome to all former students"),
        @("Educational Wings", "Tamil Nadu State Board (Matriculation & Higher Secondary HSC) and CBSE", "Comprehensive education from Primary to Higher Secondary"),
        @("Key Facilities", "Atal Tinkering Lab (ATL), Physics, Chemistry, Biology & Computer Labs, Sprawling Sports Ground", "State-of-the-art infrastructure for science, technology & athletics"),
        @("Quality Certification", "ISO 21001 / EOMS Certified Educational Organization Management", "Committed to continuous improvement and academic excellence"),
        @("Alumni Portal URL", "https://khsse-alumni.pages.dev/ (Web App)", "Cloudflare Pages PWA Web Application"),
        @("Super Admin Password", "vira", "Master password for security console, sync & export"),
        @("Official School Website", "https://khsse.com/", "Main institutional portal for admissions and updates")
    )

    for ($r = 0; $r -lt $overviewData.Count; $r++) {
        $curR = 5 + $r
        $cLabel = $ws5.Cells.Item($curR, 1)
        $cLabel.Value2 = $overviewData[$r][0]
        $cLabel.Font.Name = "Calibri"
        $cLabel.Font.Size = 10
        $cLabel.Font.Bold = $true
        $cLabel.Font.Color = $COLOR_NAVY_DARK
        $cLabel.Interior.Color = $COLOR_LIGHT_GOLD
        $cLabel.VerticalAlignment = -4108

        $ws5.Range("B$curR:D$curR").Merge()
        $cVal = $ws5.Cells.Item($curR, 2)
        $cVal.Value2 = $overviewData[$r][1]
        $cVal.Font.Name = "Calibri"
        $cVal.Font.Size = 9.5
        $cVal.WrapText = $true
        $cVal.VerticalAlignment = -4108

        $cNote = $ws5.Cells.Item($curR, 5)
        $cNote.Value2 = $overviewData[$r][2]
        $cNote.Font.Name = "Calibri"
        $cNote.Font.Size = 8.5
        $cNote.Font.Color = 4737092
        $cNote.WrapText = $true
        $cNote.VerticalAlignment = -4108

        $ws5.Rows.Item($curR).RowHeight = 35
    }
    $ws5.Range("A5:E" + (4 + $overviewData.Count)).Borders.Color = $COLOR_BORDER

    $ws5.Columns.Item(1).ColumnWidth = 24
    $ws5.Columns.Item(2).ColumnWidth = 30
    $ws5.Columns.Item(3).ColumnWidth = 30
    $ws5.Columns.Item(4).ColumnWidth = 30
    $ws5.Columns.Item(5).ColumnWidth = 35

    # =========================================================================
    # SHEET 7: Daily_Log (Operational Audit Trail)
    # =========================================================================
    Write-Host "Creating Sheet 7: Daily Log & Audit Trail..."
    $ws6 = $workbook.Sheets.Add([System.Reflection.Missing]::Value, $ws5)
    $ws6.Name = "Daily_Log"

    $ws6.Range("A1:G1").Merge()
    $ws6.Range("A1").Value2 = "KAMLAVATI HIGHER SECONDARY SCHOOL (KHSSE) • DAILY LOG & AUDIT TRAIL"
    $ws6.Range("A1").Font.Name = "Calibri"
    $ws6.Range("A1").Font.Size = 14
    $ws6.Range("A1").Font.Bold = $true
    $ws6.Range("A1").Font.Color = $COLOR_WHITE
    $ws6.Range("A1").Interior.Color = $COLOR_NAVY_DARK
    $ws6.Range("A1").RowHeight = 32
    $ws6.Range("A1").VerticalAlignment = -4108
    $ws6.Range("A1").HorizontalAlignment = -4108

    $ws6.Range("A2:G2").Merge()
    $ws6.Range("A2").Value2 = "KHSS_Database Daily Change Logs, Master Synchronization & Security Audit Records"
    $ws6.Range("A2").Font.Name = "Calibri"
    $ws6.Range("A2").Font.Size = 10.5
    $ws6.Range("A2").Font.Bold = $true
    $ws6.Range("A2").Font.Color = $COLOR_NAVY_DARK
    $ws6.Range("A2").Interior.Color = $COLOR_LIGHT_GOLD
    $ws6.Range("A2").RowHeight = 22
    $ws6.Range("A2").VerticalAlignment = -4108
    $ws6.Range("A2").HorizontalAlignment = -4108

    $ws6.Range("A3:B3").Merge()
    $cBack6 = $ws6.Range("A3")
    Set-NavButton $cBack6 "Table_of_Contents" "🔙 Back to Table of Contents"
    $ws6.Range("C3:G3").Merge()
    $ws6.Range("C3").Value2 = "💡 Reference: All administrative modifications, alumni roster syncs, and security credential revisions are logged here."
    $ws6.Range("C3").Font.Name = "Calibri"
    $ws6.Range("C3").Font.Size = 9.5
    $ws6.Range("C3").Font.Italic = $true
    $ws6.Range("C3").Font.Color = $COLOR_NAVY_DARK
    $ws6.Range("C3").Interior.Color = $COLOR_LIGHT_BLUE
    $ws6.Range("C3").VerticalAlignment = -4108
    $ws6.Rows.Item(3).RowHeight = 24

    $headers6 = @(
        "Log ID",
        "Timestamp (IST)",
        "Operator / Role",
        "Action Category",
        "Target Sheet / Module",
        "Detailed Description & Modifications",
        "Sync Status"
    )

    for ($col = 0; $col -lt $headers6.Length; $col++) {
        $cell = $ws6.Cells.Item(5, $col + 1)
        $cell.Value2 = $headers6[$col]
        $cell.Font.Name = "Calibri"
        $cell.Font.Size = 11
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_WHITE
        $cell.Interior.Color = $COLOR_NAVY_HEADER
        $cell.HorizontalAlignment = -4108
        $cell.VerticalAlignment = -4108
        $cell.WrapText = $true
    }
    $ws6.Rows.Item(5).RowHeight = 28

    $logData = @(
        @("LOG-001", "2026-11-15 10:00:00", "System Architect", "INITIALIZATION", "All Modules", "Master KHSSE Alumni Database schema generated for Kamlavati Higher Secondary School, Sahupuram.", "Synchronized"),
        @("LOG-002", "2026-11-15 10:30:00", "Super Admin (vira)", "DATA_SYNC", "Alumni_Directory", "Imported 65 verified seed alumni spanning 1972 to 2026 batches across CBSE, HSC & Matriculation wings.", "Synchronized"),
        @("LOG-003", "2026-11-15 11:15:00", "Principal Office", "PATRON_UPDATE", "Patron_&_Portal_Overview", "Principal Mr. E. Stephen Paulasir welcome letter and official contact credentials synchronized.", "Synchronized"),
        @("LOG-004", "2026-11-15 12:00:00", "System Architect", "DEPLOYMENT", "Web App / PWA", "Progressive Web App (PWA) cache, service worker v1.0.0, and Cloudflare Pages bundle finalized.", "Synchronized"),
        @("LOG-005", "2026-11-15 14:00:00", "Cloud Sync Engine", "CLOUD_DEPLOY", "Google Drive", "KHSS_Database prepared for synchronization to Google Drive under My Drive > VIRA > Apps > Databases > Alumni > KHSS folder.", "Synchronized")
    )

    for ($r = 0; $r -lt $logData.Count; $r++) {
        $curR = 6 + $r
        for ($c = 0; $c -lt $logData[$r].Length; $c++) {
            $ws6.Cells.Item($curR, $c + 1).Value2 = $logData[$r][$c]
        }
        if ($r % 2 -eq 1) {
            $ws6.Range("A$curR:G$curR").Interior.Color = $COLOR_ZEBRA_LIGHT
        }
        $ws6.Rows.Item($curR).RowHeight = 35
    }
    $ws6.Range("A5:G" + (5 + $logData.Count)).Borders.Color = $COLOR_BORDER

    for ($c = 1; $c -le 7; $c++) {
        $ws6.Columns.Item($c).AutoFit() | Out-Null
        if ($ws6.Columns.Item($c).ColumnWidth -lt 14) { $ws6.Columns.Item($c).ColumnWidth = 14 }
        if ($ws6.Columns.Item($c).ColumnWidth -gt 50) { $ws6.Columns.Item($c).ColumnWidth = 50 }
    }

    # =========================================================================
    # SHEET 8: Chat (Conference & Universal Chat Message Archive)
    # =========================================================================
    Write-Host "Creating Sheet 8: Conference & Universal Chat Archive..."
    $ws7 = $workbook.Sheets.Add([System.Reflection.Missing]::Value, $ws6)
    $ws7.Name = "Chat"

    $ws7.Range("A1:L1").Merge()
    $ws7.Range("A1").Value2 = "KAMLAVATI HIGHER SECONDARY SCHOOL (KHSSE) • CONFERENCE & CHAT ARCHIVE"
    $ws7.Range("A1").Font.Name = "Calibri"
    $ws7.Range("A1").Font.Size = 14
    $ws7.Range("A1").Font.Bold = $true
    $ws7.Range("A1").Font.Color = $COLOR_WHITE
    $ws7.Range("A1").Interior.Color = $COLOR_NAVY_DARK
    $ws7.Range("A1").RowHeight = 35
    $ws7.Range("A1").VerticalAlignment = -4108
    $ws7.Range("A1").HorizontalAlignment = -4108

    $ws7.Range("A2:L2").Merge()
    $ws7.Range("A2").Value2 = "Universal Conference & Chat Real-Time Message Archive | All Channels, Video In-Meeting Chats & Teacher Direct Messages"
    $ws7.Range("A2").Font.Name = "Calibri"
    $ws7.Range("A2").Font.Size = 10.5
    $ws7.Range("A2").Font.Bold = $true
    $ws7.Range("A2").Font.Color = $COLOR_NAVY_DARK
    $ws7.Range("A2").Interior.Color = $COLOR_LIGHT_GOLD
    $ws7.Range("A2").RowHeight = 24
    $ws7.Range("A2").VerticalAlignment = -4108
    $ws7.Range("A2").HorizontalAlignment = -4108

    # Navigation Return Button & Tip
    $ws7.Range("A3:B3").Merge()
    $cBack7 = $ws7.Range("A3")
    Set-NavButton $cBack7 "Table_of_Contents" "🔙 Back to Table of Contents"

    $ws7.Range("C3:L3").Merge()
    $ws7.Range("C3").Value2 = "💡 Tip: All messages posted in the portal Conference & Chat channels and live video meeting chat are permanently synchronized here in real time."
    $ws7.Range("C3").Font.Name = "Calibri"
    $ws7.Range("C3").Font.Size = 9.5
    $ws7.Range("C3").Font.Italic = $true
    $ws7.Range("C3").Font.Color = $COLOR_NAVY_DARK
    $ws7.Range("C3").Interior.Color = $COLOR_LIGHT_BLUE
    $ws7.Range("C3").VerticalAlignment = -4108
    $ws7.Rows.Item(3).RowHeight = 24

    $headers7 = @(
        "Message ID",
        "Timestamp (IST)",
        "Channel ID",
        "Channel / Room Name",
        "Sender Name",
        "Sender Role / Batch",
        "Sender Mobile / WhatsApp",
        "Message Content / Transcript",
        "Message Type",
        "Media / Duration / URL",
        "Reactions & Emojis",
        "Sync & Verification Status"
    )

    for ($col = 0; $col -lt $headers7.Length; $col++) {
        $cell = $ws7.Cells.Item(5, $col + 1)
        $cell.Value2 = $headers7[$col]
        $cell.Font.Name = "Calibri"
        $cell.Font.Size = 10
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_WHITE
        $cell.Interior.Color = $COLOR_NAVY_HEADER
        $cell.HorizontalAlignment = -4108
        $cell.VerticalAlignment = -4108
        $cell.WrapText = $true
    }
    $ws7.Rows.Item(5).RowHeight = 28

    $chatData = @(
        @("msg-gen-01", "15-11-2026 09:30:00 IST", "khss-general", "#khss-general • All-Batches Hall", "Principal Mr. E. Stephen Paulasir", "Principal, Kamlavati Higher Secondary School", "+91 94899 36133", "Dear alumni, teachers, and distinguished students across 50 years of Kamlavati School (1972–2026+) — It brings me immense joy to welcome you all to our official KHSSE Universal Conference & Alumni Hall. This platform is envisioned to unite every single batch under one roof. May our school's rich heritage in academics, Atal Tinkering Lab innovations, sports, and community values continue to inspire through our lifelong bond.", "Voice Note & Pinned", "38s Voice Note", "❤️: 28; 🙏: 22; 🎓: 19; 🏫: 16", "Delivered & Synced"),
        @("msg-gen-02", "15-11-2026 10:15:00 IST", "khss-general", "#khss-general • All-Batches Hall", "Dr. K. Senthil Kumar", "1982 HSC Science • Research Scientist", "+91 94431 82710", "Respected Principal Sir, beloved teachers and fellow alumni! Remembering our sports day march past and laboratory experiments in the Sahupuram campus. Sharing our batch memories.", "Text & Document", "High-Tc_Superconductivity_Cuprates_Archive.pdf (2.4 MB)", "🔬: 14; 👏: 9; 👍: 11", "Delivered & Synced"),
        @("msg-gen-03", "15-11-2026 11:00:00 IST", "khss-general", "#khss-general • All-Batches Hall", "Prof. Meenakshi Sundaram R", "1988 HSC • IISc Bengaluru Faculty", "+91 98402 11223", "Warm greetings from IISc Bengaluru! We are organizing a National Symposium on Quantum Materials & Energy Devices next month. Special invitations are being reserved for Kamlavati postgraduate scholars.", "Voice Note", "24s Voice Note", "💡: 8; 👏: 12", "Delivered & Synced"),
        @("msg-gen-04", "15-11-2026 11:45:00 IST", "khss-general", "#khss-general • All-Batches Hall", "Dr. Venkataraman Parthasarathy", "1994 HSC • Intel Labs Principal Engineer", "+1 408 555 0192", "Sharing a photo of our Kamlavati science exhibition working models and school quadrangle from our farewell batch with beloved teachers.", "Photo", "KHSSE_Science_Exhibition_Archive.jpg", "❤️: 19; ✨: 14", "Delivered & Synced"),
        @("msg-gen-05", "15-11-2026 12:20:00 IST", "khss-general", "#khss-general • All-Batches Hall", "Dr. Preetha Narayanan", "1999 HSC Bio-Maths • Medical Physicist", "+1 212 555 0148", "Kamlavati Higher Secondary School, Sahupuram township campus pin shared for international alumni arriving for the Golden Jubilee reunion.", "Location Pin", "https://maps.google.com/?q=Kamlavati+Higher+Secondary+School+Sahupuram+Tamil+Nadu", "📍: 11; 👍: 8", "Delivered & Synced"),
        @("msg-gen-06", "15-11-2026 12:55:00 IST", "khss-general", "#khss-general • All-Batches Hall", "Dr. K. Senthil Nathan", "1983 HSC Science • Interventional Cardiologist", "+91 98410 77889", "Notice for upcoming Golden Jubilee Commemorative Monograph: The editorial team has compiled 50 years of school history, campus memories, and alumni achievements guided by Principal Mr. Stephen Paulasir and teachers.", "Spoiler / Text", "Golden Jubilee Monograph Draft", "🔥: 7; 🎉: 10", "Delivered & Synced"),
        @("msg-gen-07", "15-11-2026 13:10:00 IST", "khss-general", "#khss-general • All-Batches Hall", "KHSSE Association Anchor", "Central Coordination Committee", "+91 94899 36133", "All Batch Coordinators (1972–2026+) are invited to the live WebRTC HD Video Conference tonight at 7:30 PM IST. Tap the Join Video Conference button above.", "Preserved Scheduling Note", "Audit Preserved", "📅: 15; 👏: 12", "Preserved in Archive"),
        @("msg-dm-aso-01", "15-11-2026 13:25:00 IST", "dm-paulasir", "Mr. E. Stephen Paulasir (Principal DM)", "Principal Mr. E. Stephen Paulasir", "Principal, Kamlavati Higher Secondary School", "+91 94899 36133", "Dear student and alumnus, thank you for actively engaging with our KHSSE platform. Whenever you need guidance, school transcripts, or wish to volunteer as a student mentor, do reach out directly here, or via email at kamlavati72@yahoo.com or phone +91 94899 36133 / 04639-280227.", "Direct Message", "Official School Channel", "🙏: 1; ❤️: 1", "Delivered & Synced"),
        @("msg-conf-01", "15-11-2026 13:40:00 IST", "in-meeting-conference", "KHSSE Live WebRTC HD Video Conference Hall", "Mr. Veerabagu S", "1998 Batch HSC • Technology Anchor", "+91 84464 43108", "Welcome to the live Kamlavati Higher Secondary School virtual alumni meet! Audio, HD 1080p camera, and screen sharing are active for all batchmates.", "In-Meeting Live Chat", "Conference Room 1080p", "👋: 20; 🎓: 18", "Delivered & Synced")
    )

    for ($r = 0; $r -lt $chatData.Count; $r++) {
        $curR = 6 + $r
        for ($c = 0; $c -lt $chatData[$r].Length; $c++) {
            $ws7.Cells.Item($curR, $c + 1).Value2 = $chatData[$r][$c]
        }
        if ($r % 2 -eq 1) {
            $ws7.Range("A$curR:L$curR").Interior.Color = $COLOR_ZEBRA_LIGHT
        }
        $ws7.Rows.Item($curR).RowHeight = 35
    }

    # Add 10 blank template rows for future sync
    for ($b = 0; $b -lt 10; $b++) {
        $bRow = 6 + $chatData.Count + $b
        $ws7.Cells.Item($bRow, 1).Value2 = "msg-live-sync-$($b + 1)"
        $ws7.Cells.Item($bRow, 2).Value2 = "Awaiting Message"
        $ws7.Cells.Item($bRow, 12).Value2 = "Ready for Instant Sync"
        $ws7.Rows.Item($bRow).RowHeight = 22
    }

    $ws7.Range("A5:L" + (5 + $chatData.Count + 10)).Borders.Color = $COLOR_BORDER

    for ($c = 1; $c -le 12; $c++) {
        $ws7.Columns.Item($c).AutoFit() | Out-Null
        if ($ws7.Columns.Item($c).ColumnWidth -lt 14) { $ws7.Columns.Item($c).ColumnWidth = 14 }
        if ($ws7.Columns.Item($c).ColumnWidth -gt 50) { $ws7.Columns.Item($c).ColumnWidth = 50 }
    }

    # =========================================================================
    # SHEET 9: Mobile_Auth_Registry (Verified Mobile Numbers & Identity Audit)
    # =========================================================================
    Write-Host "Creating Sheet 9: Mobile Auth Registry..."
    $ws8 = $workbook.Sheets.Add([System.Reflection.Missing]::Value, $ws7)
    $ws8.Name = "Mobile_Auth_Registry"

    # Main Header Banner
    $ws8.Range("A1:I1").Merge()
    $ws8.Range("A1").Value2 = "KAMLAVATI HIGHER SECONDARY SCHOOL, SAHUPURAM • MOBILE AUTHENTICATION & IDENTITY REGISTRY"
    $ws8.Range("A1").Font.Name = "Calibri"
    $ws8.Range("A1").Font.Size = 14
    $ws8.Range("A1").Font.Bold = $true
    $ws8.Range("A1").Font.Color = $COLOR_WHITE
    $ws8.Range("A1").Interior.Color = $COLOR_NAVY_DARK
    $ws8.Range("A1").RowHeight = 35
    $ws8.Range("A1").VerticalAlignment = -4108
    $ws8.Range("A1").HorizontalAlignment = -4108

    $ws8.Range("A2:I2").Merge()
    $ws8.Range("A2").Value2 = "Official Verified Mobile Registry | Secure OTP & SMS Verification Log | Identity Binding & Session Audit"
    $ws8.Range("A2").Font.Name = "Calibri"
    $ws8.Range("A2").Font.Size = 10.5
    $ws8.Range("A2").Font.Bold = $true
    $ws8.Range("A2").Font.Color = $COLOR_NAVY_DARK
    $ws8.Range("A2").Interior.Color = $COLOR_LIGHT_GOLD
    $ws8.Range("A2").RowHeight = 24
    $ws8.Range("A2").VerticalAlignment = -4108
    $ws8.Range("A2").HorizontalAlignment = -4108

    # Navigation Return Button & Tip
    $ws8.Range("A3:B3").Merge()
    $cBack8 = $ws8.Range("A3")
    Set-NavButton $cBack8 "Table_of_Contents" "🔙 Back to Table of Contents"

    $ws8.Range("C3:I3").Merge()
    $ws8.Range("C3").Value2 = "💡 Tip: Every alumni mobile verification (OTP / SMS) is recorded here with timestamp, country code, verified mobile number, and alumni account binding."
    $ws8.Range("C3").Font.Name = "Calibri"
    $ws8.Range("C3").Font.Size = 9.5
    $ws8.Range("C3").Font.Italic = $true
    $ws8.Range("C3").Font.Color = $COLOR_NAVY_DARK
    $ws8.Range("C3").Interior.Color = $COLOR_LIGHT_BLUE
    $ws8.Range("C3").VerticalAlignment = -4108
    $ws8.Rows.Item(3).RowHeight = 24

    $headers8 = @(
        "Auth Log ID",
        "Verified Timestamp (IST)",
        "Mobile Number (E.164)",
        "Country Code",
        "Authentication Status",
        "Alumni ID",
        "Registered Full Name",
        "Curriculum Stream & Batch",
        "Database Sync State"
    )

    for ($col = 0; $col -lt $headers8.Length; $col++) {
        $cell = $ws8.Cells.Item(5, $col + 1)
        $cell.Value2 = $headers8[$col]
        $cell.Font.Name = "Calibri"
        $cell.Font.Size = 10
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_WHITE
        $cell.Interior.Color = $COLOR_NAVY_HEADER
        $cell.HorizontalAlignment = -4108
        $cell.VerticalAlignment = -4108
        $cell.WrapText = $true
    }
    $ws8.Rows.Item(5).RowHeight = 28

    # Clean, empty rows for incoming live OTP / SMS authentications from the web app
    # (No mock or dummy data: real records are appended dynamically as alumni authenticate)
    for ($r = 6; $r -le 25; $r++) {
        $ws8.Rows.Item($r).RowHeight = 24
        if ($r % 2 -eq 1) {
            $ws8.Range("A$r:I$r").Interior.Color = $COLOR_ZEBRA_LIGHT
        }
    }

    $ws8.Range("A5:I25").Borders.Color = $COLOR_BORDER
    $ws8.Range("A6:I25").Font.Name = "Calibri"
    $ws8.Range("A6:I25").Font.Size = 10
    $ws8.Range("A6:I25").VerticalAlignment = -4108

    for ($c = 1; $c -le 9; $c++) {
        $ws8.Columns.Item($c).AutoFit() | Out-Null
        if ($ws8.Columns.Item($c).ColumnWidth -lt 16) { $ws8.Columns.Item($c).ColumnWidth = 16 }
        if ($ws8.Columns.Item($c).ColumnWidth -gt 45) { $ws8.Columns.Item($c).ColumnWidth = 45 }
    }

    # =========================================================================
    # SHEET 10: Feedback (Alumni Ratings, Reviews & Threaded Community Discussion)
    # =========================================================================
    Write-Host "Creating Sheet 10: Feedbacks..."
    $ws9 = $workbook.Sheets.Add([System.Reflection.Missing]::Value, $ws8)
    $ws9.Name = "Feedbacks"

    # Header Banner
    $ws9.Range("A1:M1").Merge()
    $ws9.Range("A1").Value2 = "KAMLAVATI HIGHER SECONDARY SCHOOL, SAHUPURAM (DCW) • ALUMNI WEBAPP COMMUNITY FEEDBACK & REVIEWS REGISTRY"
    $ws9.Range("A1").Font.Name = "Calibri"
    $ws9.Range("A1").Font.Size = 14
    $ws9.Range("A1").Font.Bold = $true
    $ws9.Range("A1").Font.Color = $COLOR_WHITE
    $ws9.Range("A1").Interior.Color = $COLOR_NAVY_DARK
    $ws9.Range("A1").RowHeight = 35
    $ws9.Range("A1").VerticalAlignment = -4108
    $ws9.Range("A1").HorizontalAlignment = -4108

    # Subtitle Banner
    $ws9.Range("A2:M2").Merge()
    $ws9.Range("A2").Value2 = "Kamlavati Hr. Sec. School Trust & DCW Limited | Live Portal Reviews, Ratings & Threaded Community Discussion Log"
    $ws9.Range("A2").Font.Name = "Calibri"
    $ws9.Range("A2").Font.Size = 10.5
    $ws9.Range("A2").Font.Bold = $true
    $ws9.Range("A2").Font.Color = $COLOR_NAVY_DARK
    $ws9.Range("A2").Interior.Color = $COLOR_LIGHT_GOLD
    $ws9.Range("A2").RowHeight = 24
    $ws9.Range("A2").VerticalAlignment = -4108
    $ws9.Range("A2").HorizontalAlignment = -4108

    # Navigation Link Row 3
    Set-NavButton $ws9.Range("A3:B3") "Table_of_Contents" "🔙 Back to Table of Contents"
    $ws9.Range("A3:B3").Interior.Color = $COLOR_LIGHT_GOLD
    $ws9.Range("A3:B3").RowHeight = 24
    $ws9.Range("A3:B3").VerticalAlignment = -4108
    $ws9.Range("A3:B3").HorizontalAlignment = -4108

    $ws9.Range("C3:M3").Merge()
    $ws9.Range("C3").Value2 = "💡 Reference: All webapp ratings, user reviews, and threaded community replies are recorded here in real time."
    $ws9.Range("C3").Font.Name = "Calibri"
    $ws9.Range("C3").Font.Size = 9.5
    $ws9.Range("C3").Font.Italic = $true
    $ws9.Range("C3").Font.Color = $COLOR_NAVY_DARK
    $ws9.Range("C3").Interior.Color = $COLOR_LIGHT_BLUE
    $ws9.Range("C3").VerticalAlignment = -4108
    $ws9.Range("C3").HorizontalAlignment = -4108

    # Blank Row 4
    $ws9.Rows.Item(4).RowHeight = 10

    # Headers Row 5
    $fbHeaders = @(
        "Feedback / Reply ID", "Logged Timestamp (IST)", "Entry Type", "Parent Feedback ID",
        "Author Name", "Author Role / Status", "Alumni ID", "Stream & Batch",
        "Star Rating (1-5)", "Category / Topic", "Review / Reply Content", "Helpful Upvotes", "Verification State"
    )
    for ($c = 0; $c -lt $fbHeaders.Length; $c++) {
        $cell = $ws9.Cells.Item(5, $c + 1)
        $cell.Value2 = $fbHeaders[$c]
        $cell.Font.Name = "Calibri"
        $cell.Font.Size = 10.5
        $cell.Font.Bold = $true
        $cell.Font.Color = $COLOR_WHITE
        $cell.Interior.Color = $COLOR_NAVY_HEADER
        $cell.HorizontalAlignment = -4108
        $cell.VerticalAlignment = -4108
        $cell.WrapText = $true
    }
    $ws9.Rows.Item(5).RowHeight = 28

    # Seed Feedback & Replies Data
    $seedFeedbacks = @(
        @("FB-001", "2026-11-15 10:30:00 IST", "Primary Review", "", "Er. S. Ramasubramanian", "Registered Alumnus", "khss-1982-01", "1982 HSC Bio-Maths", "5", "Platform Experience", "Magnificent initiative by Principal Mr. E. Stephen Paulasir! Looking at the batch chronicle and reconnecting with our teachers at Sahupuram brought back golden memories. Proud alumnus of Kamlavati.", "18", "Verified Published"),
        @("REPLY-001-01", "2026-11-15 11:15:00 IST", "Thread Reply", "FB-001", "Mr. E. Stephen Paulasir, M.Sc., M.A., B.Ed.", "Principal & Patron", "khss-patron-01", "Principal & Patron", "", "Discussion Reply", "Thank you Ramasubramanian! The school is immensely proud of your professional milestones and your unwavering affection for Kamlavati.", "9", "Verified Published"),
        @("REPLY-001-02", "2026-11-15 11:45:00 IST", "Thread Reply", "FB-001", "Dr. K. Murugesan", "Registered Alumnus", "khss-1985-02", "1985 HSC CS", "", "Discussion Reply", "Truly heartwarming to see our school's alumni network thriving across the globe.", "5", "Verified Published"),
        @("FB-002", "2026-11-15 11:00:00 IST", "Primary Review", "", "Dr. Meenakshi Sundaram K", "Registered Alumnus", "khss-1994-04", "1994 HSC Computer Science", "5", "Alumni Connect & Reunion", "The zero-duplicate mobile OTP verification worked smoothly! The Atal Tinkering Lab and science exhibition memories brought back so much nostalgia from our Sahupuram campus.", "14", "Verified Published"),
        @("FB-003", "2026-11-15 11:30:00 IST", "Primary Review", "", "Er. A. Vignesh Kumar", "Registered Alumnus", "khss-2012-15", "2012 CBSE Class 12", "5", "Conference & Video Chat", "WebRTC conference room audio works flawlessly even on low bandwidth. Great platform for conducting alumni-student career guidance sessions!", "12", "Verified Published"),
        @("FB-004", "2026-11-15 12:00:00 IST", "Primary Review", "", "Anonymous Alumnus (Name: R. Karthikeyan)", "Anonymous", "", "2018 HSC Commerce", "5", "Platform Experience", "Intuitive Swiggy navigation and instant Google Sheets sync. Highly recommended for all KHSS batches!", "8", "Verified Published")
    )

    for ($row = 0; $row -lt $seedFeedbacks.Length; $row++) {
        $rIdx = 6 + $row
        for ($col = 0; $col -lt $seedFeedbacks[$row].Length; $col++) {
            $val = [string]$seedFeedbacks[$row][$col]
            $ws9.Cells.Item($rIdx, $col + 1).Value2 = $val
        }
        $ws9.Rows.Item($rIdx).RowHeight = 24
        if ($row % 2 -eq 1) {
            $ws9.Range("A$rIdx:M$rIdx").Interior.Color = $COLOR_ZEBRA_LIGHT
        }
    }

    $tableRange9 = $ws9.Range("A5:M" + (5 + $seedFeedbacks.Length))
    $tableRange9.Borders.Color = $COLOR_BORDER
    $tableRange9.Borders.Weight = 2
    $ws9.Range("A5:M" + (5 + $seedFeedbacks.Length)).AutoFilter() | Out-Null

    $ws9.Columns.Item(1).ColumnWidth = 20   # Feedback / Reply ID
    $ws9.Columns.Item(2).ColumnWidth = 24   # Logged Timestamp
    $ws9.Columns.Item(3).ColumnWidth = 18   # Entry Type
    $ws9.Columns.Item(4).ColumnWidth = 20   # Parent Feedback ID
    $ws9.Columns.Item(5).ColumnWidth = 26   # Author Name
    $ws9.Columns.Item(6).ColumnWidth = 24   # Author Role / Status
    $ws9.Columns.Item(7).ColumnWidth = 20   # Alumni ID
    $ws9.Columns.Item(8).ColumnWidth = 26   # Stream & Batch
    $ws9.Columns.Item(9).ColumnWidth = 16   # Star Rating
    $ws9.Columns.Item(10).ColumnWidth = 26  # Category / Topic
    $ws9.Columns.Item(11).ColumnWidth = 50  # Review / Reply Content
    $ws9.Columns.Item(12).ColumnWidth = 18  # Helpful Upvotes
    $ws9.Columns.Item(13).ColumnWidth = 22  # Verification State

    # Focus back on Table of Contents and apply verified live KPI formulas now that all sheets exist
    $ws0.Activate()
    $ws0.Range("A6").Formula = "=COUNTA('Alumni_Directory'!D6:D350)"
    $ws0.Range("C6").Formula = "=COUNTIF('Alumni_Directory'!T6:T350, `"Yes`")"
    $ws0.Range("D6").Formula = "=COUNTA('Memories_&_Tributes'!B6:B50)"
    $ws0.Range("E6").Formula = "=COUNTA('Mobile_Auth_Registry'!C6:C200)"
    $ws0.Range("F6").Formula = "=COUNTA('Chat'!A6:A200)"

    # Save workbook
    if (Test-Path $OutputPath) { Remove-Item $OutputPath -Force }
    $workbook.SaveAs($OutputPath)
    Write-Host "Successfully created master workbook: $OutputPath"
    $workbook.Close($false)
}
finally {
    $excel.Quit()
    [System.Runtime.Interopservices.Marshal]::ReleaseComObject($excel) | Out-Null
}
