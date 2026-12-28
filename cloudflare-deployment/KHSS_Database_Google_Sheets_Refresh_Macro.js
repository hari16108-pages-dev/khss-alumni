/**
 * ==============================================================================
 * KAMLAVATI HIGHER SECONDARY SCHOOL, SAHUPURAM (DCW) • GOOGLE SHEETS AUTOMATION
 * KHSS_Database: Two-Way Cloud Synchronization Engine & Webhook Bridge
 * Drive Path: My Drive > VIRA > Apps > Databases > Alumni > KHSS > KHSS_Database
 * ==============================================================================
 * 
 * INSTRUCTIONS TO INSTALL IN GOOGLE SHEETS (1-Minute Setup):
 * 1. Open your "KHSS_Database" in Google Sheets:
 *    https://docs.google.com/spreadsheets/d/1PmLZ-leFa-IfcnsnTkfikMHSaAX2hLm7LbaqsHoo_Mk/edit
 * 2. In the top menu bar, click: "Extensions" > "Apps Script".
 * 3. Delete any default code in Code.gs, and paste this entire file contents.
 * 4. Click the Save icon (💾 or Ctrl + S).
 * 5. In Apps Script, click: "Deploy" > "New Deployment".
 * 6. Select Type: "Web app".
 * 7. Set:
 *    - Description: "KHSS Bidirectional Sync Webhook"
 *    - Execute as: "Me (your Google account)"
 *    - Who has access: "Anyone"
 * 8. Click "Deploy", approve access permissions, and COPY the generated Web App URL:
 *    (e.g., https://script.google.com/macros/s/.../exec)
 * 9. In your KHSS Alumni Connect Web App:
 *    - Click "Admin" (Password: vira)
 *    - Paste the Web App URL into "Google Apps Script Web App URL (Direct Write Webhook)"
 *    - Click "Save & Connect Webhook"
 * 10. You now have 100% instantaneous bidirectional sync between the Web App and Google Sheets!
 * ==============================================================================
 */

/**
 * Automatically creates the custom "🔄 KHSS Tools" menu when the spreadsheet opens.
 */
function onOpen() {
  var ui = SpreadsheetApp.getUi();
  ui.createMenu('🔄 KHSS Tools')
    .addItem('🔄 Refresh Table of Contents & Metrics', 'refreshTableOfContents')
    .addItem('⚡ Setup All Missing Tabs (Feedbacks, Chat, Mobile Auth)', 'setupAllMissingTabs')
    .addItem('🔗 Display & Register Web App Webhook URL', 'displayWebhookUrl')
    .addItem('⭐ Verify / Setup "Feedbacks" Tab', 'setupFeedbackTab')
    .addItem('💼 Verify / Setup "Job_Opportunities" Tab', 'setupJobOpportunitiesTab')
    .addItem('📑 Verify / Setup "Daily_Log" Tab', 'setupDailyLogTab')
    .addItem('📱 Verify / Setup "Mobile_Auth_Registry" Tab', 'setupMobileAuthRegistryTab')
    .addItem('🗣️ Verify / Setup "Chat" Tab', 'setupChatTab')
    .addItem('🧹 Clean Irrelevant & Duplicate Sync Logs', 'cleanIrrelevantDailyLogs')
    .addItem('🗑️ Clear Daily Log Entries', 'clearDailyLog')
    .addSeparator()
    .addItem('📋 Go to Table of Contents', 'goToTableOfContents')
    .addItem('👥 Go to Alumni Directory', 'goToAlumniDirectory')
    .addItem('⭐ Go to Feedback & Reviews', 'goToFeedbackTab')
    .addItem('📜 Go to Daily Log', 'goToDailyLog')
    .addItem('💬 Go to Memories & Tributes', 'goToMemories')
    .addItem('🤝 Go to Mentorship Tracks', 'goToMentorship')
    .addItem('🗣️ Go to Chat Archive', 'goToChat')
    .addItem('📱 Go to Mobile Auth Registry', 'goToMobileAuth')
    .addSeparator()
    .addItem('🕒 Update Refresh Timestamp', 'updateRefreshTimestamp')
    .addItem('✉️ Verify / Sync Contact Email', 'verifyContactEmail')
    .addToUi();

  // Automatically record published Web App URL into Patron_&_Portal_Overview if deployed
  try {
    var serviceUrl = ScriptApp.getService().getUrl();
    if (serviceUrl && serviceUrl.indexOf("script.google.com") !== -1) {
      saveWebhookUrlToDatabase(serviceUrl);
    }
  } catch (e) {}

  // Automatically heal Table of Contents formulas if broken Excel external references ([1], [2], #ERROR) are present
  try {
    repairTableOfContentsIfBroken();
  } catch (e) {}
}

/**
 * Auto-detects and repairs broken Table of Contents formulas (e.g. from Excel external workbook tokens or #ERROR!).
 */
function repairTableOfContentsIfBroken() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var tocSheet = ss.getSheetByName('Table_of_Contents');
  if (!tocSheet) return;

  var a6Formula = tocSheet.getRange('A6').getFormula() || '';
  var a6Val = String(tocSheet.getRange('A6').getValue() || '');
  if (!a6Formula || a6Formula.indexOf('[') !== -1 || a6Val.indexOf('#ERROR') !== -1) {
    refreshTableOfContents();
  }
}

/**
 * Native Simple Trigger: Jumping to module sheets on cell selection/click in Table_of_Contents
 */
function onSelectionChange(e) {
  try {
    if (!e || !e.range) return;
    var range = e.range;
    var sheet = range.getSheet();
    if (sheet.getName() === 'Table_of_Contents') {
      var row = range.getRow();
      var col = range.getColumn();
      if (col === 2 || col === 1) {
        if (row === 18) goToFeedbackTab();
        else if (row === 10) goToAlumniDirectory();
        else if (row === 15) goToDailyLog();
        else if (row === 16) goToChat();
        else if (row === 17) goToMobileAuth();
      }
    }
  } catch (err) {}
}

/**
 * Master Setup Function:
 * Automatically creates and formats all tabs and links them on Table_of_Contents.
 */
function setupAllMissingTabs() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  setupFeedbackTab();
  setupJobOpportunitiesTab();
  setupChatTab();
  setupMobileAuthRegistryTab();
  setupDailyLogTab();
  refreshTableOfContents();

  // Auto-record Webhook URL if deployed
  try {
    var serviceUrl = ScriptApp.getService().getUrl();
    if (serviceUrl && serviceUrl.indexOf("script.google.com") !== -1) {
      saveWebhookUrlToDatabase(serviceUrl);
    }
  } catch (e) {}

  ss.toast('All tabs (Feedbacks, Chat, Mobile_Auth_Registry, Daily_Log) setup and synchronized with Table of Contents!', '🔄 KHSS_Database', 5);
}

/**
 * 1-Click Refresh Function:
 * Forces re-evaluation of all COUNTA & COUNTIF summary metrics on Table_of_Contents,
 * updates the live sync timestamp, and flushes spreadsheet cache.
 */
function refreshTableOfContents() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var tocSheet = ss.getSheetByName('Table_of_Contents');
  
  if (!tocSheet) {
    SpreadsheetApp.getUi().alert('Notice: Sheet "Table_of_Contents" was not found.');
    return;
  }

  // 1. Re-apply verified native formulas for KPI summary cards wrapped with IFERROR for robust zero-error display
  tocSheet.getRange('A6').setFormula("=IFERROR(COUNTA('Alumni_Directory'!D6:D350), 0)");
  tocSheet.getRange('C6').setFormula("=IFERROR(COUNTIF('Alumni_Directory'!T6:T350, \"Yes\"), 0)");
  tocSheet.getRange('D6').setFormula("=IFERROR(COUNTA('Memories_&_Tributes'!B6:B60), 0)");
  tocSheet.getRange('E6').setFormula("=IFERROR(COUNTA('Mobile_Auth_Registry'!C6:C200), 0)");
  tocSheet.getRange('F6').setFormula("=IFERROR(COUNTA('Chat'!A6:A200), 0)");

  // 1b. Ensure Row 16 (Chat), Row 17 (Mobile Auth), and Row 18 (Feedback) are linked & formatted
  ensureChatRowInTableOfContents(tocSheet);
  ensureMobileAuthRegistryRowInTableOfContents(tocSheet);
  ensureFeedbackRowInTableOfContents(tocSheet);

  // 2. Update Live Timestamp on Row 7
  var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
  var formattedTime = Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss");
  tocSheet.getRange('A7').setValue('🔄 Dashboard Sync Status: Live Formulas Active (Auto-updating) • Refreshed: ' + formattedTime + ' IST (All 9 Modules & Formulas Synchronized)');

  // 3. Flush to ensure immediate visual recalculation in browser
  SpreadsheetApp.flush();

  // 4. Toast notification to user
  ss.toast('Table of Contents metrics, Chat Archive, and Mobile Auth Registry synchronized successfully!', '🔄 KHSS_Database', 5);
}

/**
 * Ensures Row 16 of Table_of_Contents is populated with "7. Conference & Universal Chat Archive"
 * and links directly to the Chat sheet.
 */
function ensureChatRowInTableOfContents(tocSheet) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!tocSheet) {
    tocSheet = ss.getSheetByName('Table_of_Contents');
    if (!tocSheet) return;
  }

  var chatSheet = ss.getSheetByName('Chat');
  if (!chatSheet) {
    setupChatTab();
    chatSheet = ss.getSheetByName('Chat');
  }

  var chatSheetId = chatSheet ? chatSheet.getSheetId() : null;
  var linkFormula = (chatSheetId !== null)
    ? '=HYPERLINK("#gid=' + chatSheetId + '", "👉 Open Chat Archive")'
    : '=HYPERLINK("#\'Chat\'!A1", "👉 Open Chat Archive")';

  var row16Data = [
    '7. Conference & Universal Chat Archive',
    linkFormula,
    'Real-time bidirectional message archive of all portal chat channels, batch circles, teacher DMs, voice notes, and video conference in-meeting chat.',
    'Message ID, Timestamp, Channel ID, Room Name, Sender Name, Role/Batch, Phone, Message Content, Type, Media/Duration, Reactions, Status',
    'All Alumni, Teachers, Conference Participants & Administrators',
    '• Review real-time chat discussions\n• Archive conference deliberations\n• Audit student-mentor conversations'
  ];

  tocSheet.getRange(16, 1, 1, 6).setValues([row16Data]);

  tocSheet.getRange('A16').setFontFamily('Calibri').setFontSize(10).setFontWeight('bold').setFontColor('#0f172a').setBackground('#f8fafc');
  var b16 = tocSheet.getRange('B16');
  b16.setFontFamily('Calibri').setFontSize(10).setFontWeight('bold').setFontColor('#1e3a8a').setBackground('#fef3c7')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  if (chatSheetId !== null) {
    try {
      var rt = SpreadsheetApp.newRichTextValue()
        .setText("👉 Open Chat Archive")
        .setLinkUrl("#gid=" + chatSheetId)
        .build();
      b16.setRichTextValue(rt);
    } catch (e) {}
  }
  tocSheet.getRange('C16').setFontFamily('Calibri').setFontSize(10).setFontColor('#1f2937').setWrap(true).setBackground('#f8fafc');
  tocSheet.getRange('D16').setFontFamily('Calibri').setFontSize(9).setFontColor('#374151').setWrap(true).setBackground('#f8fafc');
  tocSheet.getRange('E16').setFontFamily('Calibri').setFontSize(9.5).setFontColor('#1f2937').setWrap(true).setBackground('#f8fafc');
  tocSheet.getRange('F16').setFontFamily('Calibri').setFontSize(9).setFontColor('#1e40af').setWrap(true).setBackground('#f8fafc');
  tocSheet.setRowHeight(16, 50);
}

/**
 * Ensures Row 17 of Table_of_Contents is populated with "8. Mobile Authentication & Identity Registry"
 * and links directly to the Mobile_Auth_Registry sheet.
 */
function ensureMobileAuthRegistryRowInTableOfContents(tocSheet) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!tocSheet) {
    tocSheet = ss.getSheetByName('Table_of_Contents');
    if (!tocSheet) return;
  }

  var authSheet = ss.getSheetByName('Mobile_Auth_Registry');
  if (!authSheet) {
    setupMobileAuthRegistryTab();
    authSheet = ss.getSheetByName('Mobile_Auth_Registry');
  }

  var authSheetId = authSheet ? authSheet.getSheetId() : null;
  var linkFormula = (authSheetId !== null)
    ? '=HYPERLINK("#gid=' + authSheetId + '", "👉 Open Mobile Registry")'
    : '=HYPERLINK("#\'Mobile_Auth_Registry\'!A1", "👉 Open Mobile Registry")';

  var row17Data = [
    '8. Mobile Authentication & Identity Registry',
    linkFormula,
    'Official register of all verified alumni mobile numbers, country codes, authentication timestamps, and member account bindings.',
    'Auth Log ID, Verified Timestamp, Mobile Number, Country Code, Auth Status, Alumni ID, Full Name, Stream & Batch, Database Sync State',
    'System Administrators, Organizing Committee & Security Anchors',
    '• Audit mobile authentications\n• Verify alumni identity bindings\n• Review OTP sync states'
  ];

  tocSheet.getRange(17, 1, 1, 6).setValues([row17Data]);

  tocSheet.getRange('A17').setFontFamily('Calibri').setFontSize(10).setFontWeight('bold').setFontColor('#0f172a').setBackground('#ffffff');
  var b17 = tocSheet.getRange('B17');
  b17.setFontFamily('Calibri').setFontSize(10).setFontWeight('bold').setFontColor('#1e3a8a').setBackground('#fef3c7')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  if (authSheetId !== null) {
    try {
      var rt = SpreadsheetApp.newRichTextValue()
        .setText("👉 Open Mobile Registry")
        .setLinkUrl("#gid=" + authSheetId)
        .build();
      b17.setRichTextValue(rt);
    } catch (e) {}
  }
  tocSheet.getRange('C17').setFontFamily('Calibri').setFontSize(10).setFontColor('#1f2937').setWrap(true).setBackground('#ffffff');
  tocSheet.getRange('D17').setFontFamily('Calibri').setFontSize(9).setFontColor('#374151').setWrap(true).setBackground('#ffffff');
  tocSheet.getRange('E17').setFontFamily('Calibri').setFontSize(9.5).setFontColor('#1f2937').setWrap(true).setBackground('#ffffff');
  tocSheet.getRange('F17').setFontFamily('Calibri').setFontSize(9).setFontColor('#1e40af').setWrap(true).setBackground('#ffffff');
  tocSheet.setRowHeight(17, 50);
}

/**
 * Creates and formats the "Daily_Log" tab in Google Sheets automatically if missing.
 */
function setupDailyLogTab() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Daily_Log');
  
  if (!sheet) {
    sheet = ss.insertSheet('Daily_Log');
  }

  // Title Banners
  sheet.getRange('A1:G1').merge();
  sheet.getRange('A1').setValue('KAMLAVATI HIGHER SECONDARY SCHOOL (KHSS) • DAILY LOG & AUDIT TRAIL')
    .setFontFamily('Calibri').setFontSize(14).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#0f172a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(1, 35);

  sheet.getRange('A2:G2').merge();
  sheet.getRange('A2').setValue('KHSS_Database Daily Change Logs, Master Synchronization & Security Audit Records')
    .setFontFamily('Calibri').setFontSize(10.5).setFontWeight('bold')
    .setFontColor('#0f172a').setBackground('#fef08a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(2, 24);

  // Return button / Navigation tip
  sheet.getRange('A3:B3').merge();
  sheet.getRange('A3').setValue('🔙 Back to Table of Contents')
    .setFontFamily('Calibri').setFontSize(10).setFontWeight('bold')
    .setFontColor('#1e3a8a').setBackground('#dbeafe')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');

  sheet.getRange('C3:G3').merge();
  sheet.getRange('C3').setValue('💡 Reference: All administrative modifications, alumni roster syncs, and security credential revisions are logged here.')
    .setFontFamily('Calibri').setFontSize(9.5).setFontStyle('italic')
    .setFontColor('#1e3a8a').setBackground('#eff6ff')
    .setVerticalAlignment('middle');
  sheet.setRowHeight(3, 24);

  // Column Headers (Row 5)
  var headers = [
    'Log ID', 'Timestamp (IST)', 'Operator / Role', 'Action Category',
    'Target Module', 'Detailed Description & Audit Modification', 'Sync Status'
  ];
  sheet.getRange(5, 1, 1, headers.length).setValues([headers])
    .setFontFamily('Calibri').setFontSize(10).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#1e3a8a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(5, 28);

  // Seed sample log entry if sheet is empty
  if (sheet.getLastRow() <= 5) {
    var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
    var nowStr = Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss") + " IST";
    var initialRows = [
      ['LOG-001', nowStr, 'Super Admin (vira)', 'System Initialization', 'Table_of_Contents', 'KHSS_Database established in Google Drive under My Drive > VIRA > Apps > Databases > Alumni > KHSS. Complete 7-sheet executive structure deployed.', 'Verified Active'],
      ['LOG-002', nowStr, 'System (Automated)', 'Seed Alumni Sync', 'Alumni_Directory', 'Synchronized 65 verified seed alumni spanning 1972–2026 across all curriculum wings & houses.', 'Verified Active'],
      ['LOG-003', nowStr, 'System (Live Sync)', 'Cloud Bridge Config', 'KHSS_Database', 'Bidirectional sync bridge connected with KHSS Web Portal.', 'Active & Live']
    ];
    sheet.getRange(6, 1, initialRows.length, 7).setValues(initialRows)
      .setFontFamily('Calibri').setFontSize(10);
  }

  sheet.activate();
  ss.toast('Daily_Log tab verified and ready!', 'KHSS_Database', 4);
}

/**
 * Navigation Shortcut: Jump to Table of Contents
 */
function goToTableOfContents() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Table_of_Contents');
  if (sheet) {
    ss.setActiveSheet(sheet);
    sheet.getRange('A1').activate();
  }
}

/**
 * Navigation Shortcut: Jump to Alumni Directory
 */
function goToAlumniDirectory() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Alumni_Directory');
  if (sheet) {
    ss.setActiveSheet(sheet);
    sheet.getRange('A5').activate();
  }
}

/**
 * Navigation Shortcut: Jump to Daily Log
 */
function goToDailyLog() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Daily_Log');
  if (sheet) {
    ss.setActiveSheet(sheet);
    sheet.getRange('A5').activate();
  }
}

/**
 * Navigation Shortcut: Jump to Memories & Tributes
 */
function goToMemories() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Memories_&_Tributes');
  if (sheet) {
    ss.setActiveSheet(sheet);
    sheet.getRange('A5').activate();
  }
}

/**
 * Navigation Shortcut: Jump to Mentorship Tracks
 */
function goToMentorship() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Mentorship_Tracks');
  if (sheet) {
    ss.setActiveSheet(sheet);
    sheet.getRange('A5').activate();
  }
}

/**
 * Navigation Shortcut: Jump to Chat Archive
 */
function goToChat() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Chat');
  if (sheet) {
    ss.setActiveSheet(sheet);
    sheet.getRange('A5').activate();
  }
}

/**
 * Navigation Shortcut: Jump to Mobile Auth Registry
 */
function goToMobileAuth() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Mobile_Auth_Registry') || setupMobileAuthRegistryTab();
  if (sheet) {
    ss.setActiveSheet(sheet);
    sheet.getRange('A5').activate();
  }
}

/**
 * Navigation Shortcut: Jump to Feedback & Reviews Tab
 */
function goToFeedbackTab() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Feedbacks') || ss.getSheetByName('Feedback') || setupFeedbackTab();
  if (sheet) {
    ss.setActiveSheet(sheet);
    sheet.getRange('A5').activate();
  }
}

/**
 * Creates and formats the "Mobile_Auth_Registry" tab in Google Sheets automatically if missing.
 */
function setupMobileAuthRegistryTab() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Mobile_Auth_Registry');
  if (!sheet) {
    sheet = ss.insertSheet('Mobile_Auth_Registry');
  }

  // Title Banners
  sheet.getRange('A1:I1').merge();
  sheet.getRange('A1').setValue('KAMLAVATI HIGHER SECONDARY SCHOOL, SAHUPURAM • MOBILE AUTHENTICATION & IDENTITY REGISTRY')
    .setFontFamily('Calibri').setFontSize(14).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#0f172a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(1, 35);

  sheet.getRange('A2:I2').merge();
  sheet.getRange('A2').setValue('Official Verified Mobile Registry | Secure OTP & SMS Verification Log | Identity Binding & Session Audit')
    .setFontFamily('Calibri').setFontSize(10.5).setFontWeight('bold')
    .setFontColor('#0f172a').setBackground('#fef08a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(2, 24);

  // Return button / Navigation tip
  sheet.getRange('A3:B3').merge();
  sheet.getRange('A3').setValue('🔙 Back to Table of Contents')
    .setFontFamily('Calibri').setFontSize(10).setFontWeight('bold')
    .setFontColor('#1e3a8a').setBackground('#dbeafe')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');

  sheet.getRange('C3:I3').merge();
  sheet.getRange('C3').setValue('💡 Tip: Every alumni mobile verification (OTP / SMS) is recorded here with timestamp, country code, verified mobile number, and alumni account binding.')
    .setFontFamily('Calibri').setFontSize(9.5).setFontStyle('italic')
    .setFontColor('#1e3a8a').setBackground('#eff6ff')
    .setVerticalAlignment('middle');
  sheet.setRowHeight(3, 24);

  var headers = [
    'Auth Log ID', 'Verified Timestamp (IST)', 'Mobile Number (E.164)', 'Country Code',
    'Authentication Status', 'Alumni ID', 'Registered Full Name', 'Curriculum Stream & Batch', 'Database Sync State'
  ];
  sheet.getRange(5, 1, 1, headers.length).setValues([headers])
    .setFontFamily('Calibri').setFontSize(10).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#1e3a8a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(5, 28);

  return sheet;
}

/**
 * Creates and formats the "Chat" tab in Google Sheets automatically if missing.
 */
function setupChatTab() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Chat');
  if (!sheet) {
    sheet = ss.insertSheet('Chat');
  }

  // Title Banners
  sheet.getRange('A1:L1').merge();
  sheet.getRange('A1').setValue('KAMLAVATI HIGHER SECONDARY SCHOOL (KHSS) • CONFERENCE & CHAT ARCHIVE')
    .setFontFamily('Calibri').setFontSize(14).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#0f172a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(1, 35);

  sheet.getRange('A2:L2').merge();
  sheet.getRange('A2').setValue('Universal Conference & Chat Real-Time Message Archive | All Channels, Video In-Meeting Chats & Teacher Direct Messages')
    .setFontFamily('Calibri').setFontSize(10.5).setFontWeight('bold')
    .setFontColor('#0f172a').setBackground('#fef08a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(2, 24);

  // Return button / Navigation tip
  sheet.getRange('A3:B3').merge();
  sheet.getRange('A3').setValue('🔙 Back to Table of Contents')
    .setFontFamily('Calibri').setFontSize(10).setFontWeight('bold')
    .setFontColor('#1e3a8a').setBackground('#dbeafe')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');

  sheet.getRange('C3:L3').merge();
  sheet.getRange('C3').setValue('💡 Tip: All messages posted in the portal Conference & Chat channels and live video meeting chat are permanently synchronized here in real time.')
    .setFontFamily('Calibri').setFontSize(9.5).setFontStyle('italic')
    .setFontColor('#1e3a8a').setBackground('#eff6ff')
    .setVerticalAlignment('middle');
  sheet.setRowHeight(3, 24);

  var headers = [
    'Message ID', 'Timestamp (IST)', 'Channel ID', 'Channel / Room Name',
    'Sender Name', 'Sender Role / Batch', 'Sender Mobile / WhatsApp',
    'Message Content / Transcript', 'Message Type', 'Media / Duration / URL',
    'Reactions & Emojis', 'Sync & Verification Status'
  ];
  sheet.getRange(5, 1, 1, headers.length).setValues([headers])
    .setFontFamily('Calibri').setFontSize(10).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#1e3a8a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(5, 28);

  return sheet;
}

/**
 * Option to clear daily logs in Google Sheet and record an audit reset marker.
 */
function clearDailyLog() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Daily_Log');
  if (!sheet) {
    SpreadsheetApp.getUi().alert('Daily_Log tab was not found.');
    return;
  }
  var ui = SpreadsheetApp.getUi();
  var res = ui.alert('Clear Daily Logs', 'Are you sure you want to clear all operational entries in the Daily Log? An audit reset marker will be recorded.', ui.ButtonSet.YES_NO);
  if (res === ui.Button.YES) {
    var lastRow = sheet.getLastRow();
    if (lastRow > 5) {
      sheet.getRange(6, 1, lastRow - 5, 7).clearContent();
    }
    var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
    var now = Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss");
    sheet.getRange(6, 1, 1, 7).setValues([[
      'LOG-RESET', now + ' IST', 'Super Admin (vira)', 'Maintenance', 'Daily_Log',
      'Daily log entries cleared by Super Admin (vira). Fresh operational logging session active.', 'Active'
    ]]);
    ss.toast('Daily logs cleared successfully in sheet!', 'Daily_Log', 4);
  }
}

/**
 * Cleans out repetitive, spammy, and non-administrative sync logs from Daily_Log tab.
 * Keeps only meaningful administrative, security, and member audit records.
 */
function cleanIrrelevantDailyLogs() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Daily_Log');
  if (!sheet) {
    SpreadsheetApp.getUi().alert('Daily_Log tab was not found.');
    return;
  }
  
  var lastRow = sheet.getLastRow();
  if (lastRow <= 4) {
    SpreadsheetApp.getUi().alert('Daily_Log has no data rows to clean.');
    return;
  }
  
  var dataRange = sheet.getRange(5, 1, lastRow - 4, 7);
  var values = dataRange.getValues();
  var rowsToDelete = [];
  var prevDesc = "";

  for (var i = 0; i < values.length; i++) {
    var row = values[i];
    var logId = String(row[0] || "").trim();
    var category = String(row[3] || "").trim();
    var desc = String(row[5] || "").trim();
    
    // Skip table header
    if (logId === "Log ID" || desc === "Detailed Description & Modifications") continue;
    
    var isIrrelevant = false;
    var catLower = category.toLowerCase();
    var descLower = desc.toLowerCase();

    if (catLower === "sync event" || catLower === "polling" || catLower === "heartbeat") {
      isIrrelevant = true;
    } else if (descLower.indexOf("official contact email updated to") !== -1 && (descLower.indexOf("live sync") !== -1 || descLower.indexOf("sync event") !== -1 || descLower.indexOf("synchronized with portal footer") !== -1 || descLower.indexOf("khss_database") !== -1 || descLower.indexOf("khss_server") !== -1)) {
      isIrrelevant = true;
    } else if (desc !== "" && desc === prevDesc) {
      isIrrelevant = true;
    }

    if (isIrrelevant) {
      rowsToDelete.push(5 + i);
    } else {
      prevDesc = desc;
    }
  }

  // Delete from bottom to top so indices do not shift
  for (var j = rowsToDelete.length - 1; j >= 0; j--) {
    sheet.deleteRow(rowsToDelete[j]);
  }

  SpreadsheetApp.flush();
  var msg = 'Purged ' + rowsToDelete.length + ' irrelevant sync / duplicate entries from Daily_Log!';
  ss.toast(msg, '🧹 Daily_Log Cleaned', 5);
}

function cleanIrrelevantDailyLogsFromApi() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Daily_Log');
  if (!sheet) return { status: "error", message: "Daily_Log tab not found" };
  
  var lastRow = sheet.getLastRow();
  if (lastRow <= 4) return { status: "success", deletedCount: 0, message: "No data rows to clean" };
  
  var values = sheet.getRange(5, 1, lastRow - 4, 7).getValues();
  var rowsToDelete = [];
  var prevDesc = "";

  for (var i = 0; i < values.length; i++) {
    var row = values[i];
    var logId = String(row[0] || "").trim();
    var category = String(row[3] || "").trim();
    var desc = String(row[5] || "").trim();
    if (logId === "Log ID" || desc === "Detailed Description & Modifications") continue;

    var catLower = category.toLowerCase();
    var descLower = desc.toLowerCase();
    var isIrrelevant = false;

    if (catLower === "sync event" || catLower === "polling" || catLower === "heartbeat") {
      isIrrelevant = true;
    } else if (descLower.indexOf("official contact email updated to") !== -1 && (descLower.indexOf("live sync") !== -1 || descLower.indexOf("sync event") !== -1 || descLower.indexOf("synchronized with portal footer") !== -1 || descLower.indexOf("khss_database") !== -1 || descLower.indexOf("khss_server") !== -1)) {
      isIrrelevant = true;
    } else if (desc !== "" && desc === prevDesc) {
      isIrrelevant = true;
    }

    if (isIrrelevant) {
      rowsToDelete.push(5 + i);
    } else {
      prevDesc = desc;
    }
  }

  for (var j = rowsToDelete.length - 1; j >= 0; j--) {
    sheet.deleteRow(rowsToDelete[j]);
  }

  SpreadsheetApp.flush();
  return { status: "success", deletedCount: rowsToDelete.length, message: "Purged " + rowsToDelete.length + " irrelevant sync log entries from Daily_Log" };
}

function clearDailyLogFromApi() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Daily_Log');
  if (!sheet) return { status: "error", message: "Daily_Log tab not found" };
  
  var lastRow = sheet.getLastRow();
  if (lastRow > 5) {
    sheet.getRange(6, 1, lastRow - 5, 7).clearContent();
  }
  var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
  var now = Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss");
  sheet.getRange(6, 1, 1, 7).setValues([[
    'LOG-RESET', now + ' IST', 'Super Admin (vira)', 'Maintenance', 'Daily_Log',
    'Daily log entries cleared by Super Admin (vira). Fresh operational logging session active.', 'Active'
  ]]);
  SpreadsheetApp.flush();
  return { status: "success", message: "Daily logs cleared successfully in sheet" };
}

/**
 * Updates the timestamp without modifying existing formulas.
 */
function updateRefreshTimestamp() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var tocSheet = ss.getSheetByName('Table_of_Contents');
  if (tocSheet) {
    var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
    var formattedTime = Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss");
    tocSheet.getRange('A7').setValue('🔄 Dashboard Sync Status: Live Formulas Active (Auto-updating) • Refreshed: ' + formattedTime + ' IST');
    ss.toast('Timestamp updated: ' + formattedTime, 'KHSS Sync', 3);
  }
}

/**
 * Verifies the Contact Email in Patron_&_Portal_Overview (cell B15)
 * and Table_of_Contents (cell D25), ensuring they are synchronized.
 */
function verifyContactEmail() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var overviewSheet = ss.getSheetByName('Patron_&_Portal_Overview');
  var tocSheet = ss.getSheetByName('Table_of_Contents');
  
  var email = "";
  if (overviewSheet) {
    email = overviewSheet.getRange('B15').getValue();
  }
  if (!email && tocSheet) {
    email = tocSheet.getRange('D25').getValue();
  }
  email = (email || "").toString().trim();
  if (!email || email.indexOf("@") === -1) {
    email = "kamlavati72@yahoo.com";
  }

  // Ensure both cells are synchronized
  if (overviewSheet) overviewSheet.getRange('B15').setValue(email);
  if (tocSheet) tocSheet.getRange('D25').setValue('📧 ' + email + ' (+91 94899 36133 / 04639-280227)');

  SpreadsheetApp.getUi().alert(
    'Contact Email Verification',
    'Active Official Email: ' + email + '\n\n' +
    'This email is synchronized with the web portal footer icon.\n' +
    'Ensure this sheet is shared with "Anyone with the link can view" for zero-auth instant live sync.',
    SpreadsheetApp.getUi().ButtonSet.OK
  );
}

/**
 * ==============================================================================
 * Web App Endpoints: Handles GET and POST requests for Two-Way Cloud Sync & Live Write.
 * (Deploy via: Extensions > Apps Script > Deploy > New Deployment > Web app > Anyone).
 * ==============================================================================
 */
function doGet(e) {
  return handleIncomingRequest(e);
}

function doPost(e) {
  return handleIncomingRequest(e);
}

function handleIncomingRequest(e) {
  var action = (e && e.parameter && e.parameter.action) ? e.parameter.action : "overview";
  var callback = (e && e.parameter && e.parameter.callback) ? e.parameter.callback : null;

  // Handle live alumnus registration / update submission
  if (action === "register" || action === "registerAlumnus" || action === "updateAlumnus") {
    var data = null;
    if (e && e.parameter && e.parameter.data) {
      try { data = JSON.parse(e.parameter.data); } catch (err) {}
    }
    if (!data && e && e.postData && e.postData.contents) {
      try { data = JSON.parse(e.postData.contents); } catch (err) {}
    }
    if (!data && e && e.parameter) {
      data = e.parameter;
    }

    var result = recordAlumnusToDatabase(data);
    var jsonStr = JSON.stringify(result);
    if (callback) {
      return ContentService.createTextOutput(callback + "(" + jsonStr + ");")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return ContentService.createTextOutput(jsonStr)
      .setMimeType(ContentService.MimeType.JSON);
  }

  // Handle instant mobile number verification recording to KHSS_Database
  if (action === "recordMobileVerification" || action === "verifyMobile") {
    var data = null;
    if (e && e.parameter && e.parameter.data) {
      try { data = JSON.parse(e.parameter.data); } catch (err) {}
    }
    if (!data && e && e.postData && e.postData.contents) {
      try { data = JSON.parse(e.postData.contents); } catch (err) {}
    }
    if (!data && e && e.parameter) {
      data = e.parameter;
    }

    var result = recordMobileVerificationToDatabase(data);
    var jsonStr = JSON.stringify(result);
    if (callback) {
      return ContentService.createTextOutput(callback + "(" + jsonStr + ");")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return ContentService.createTextOutput(jsonStr)
      .setMimeType(ContentService.MimeType.JSON);
  }

  // Handle Memory Wall Tribute submission to KHSS_Database
  if (action === "recordMemory" || action === "submitMemory") {
    var data = null;
    if (e && e.parameter && e.parameter.data) {
      try { data = JSON.parse(e.parameter.data); } catch (err) {}
    }
    if (!data && e && e.postData && e.postData.contents) {
      try { data = JSON.parse(e.postData.contents); } catch (err) {}
    }
    if (!data && e && e.parameter) {
      data = e.parameter;
    }

    var result = recordMemoryToDatabase(data);
    var jsonStr = JSON.stringify(result);
    if (callback) {
      return ContentService.createTextOutput(callback + "(" + jsonStr + ");")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return ContentService.createTextOutput(jsonStr)
      .setMimeType(ContentService.MimeType.JSON);
  }

  // Handle Memory Deletion (Super Admin Moderation)
  if (action === "deleteMemory" || action === "removeMemory") {
    var data = null;
    if (e && e.parameter && e.parameter.data) {
      try { data = JSON.parse(e.parameter.data); } catch (err) {}
    }
    if (!data && e && e.postData && e.postData.contents) {
      try { data = JSON.parse(e.postData.contents); } catch (err) {}
    }
    if (!data && e && e.parameter) {
      data = e.parameter;
    }
    var result = deleteMemoryFromDatabase(data);
    var jsonStr = JSON.stringify(result);
    if (callback) {
      return ContentService.createTextOutput(callback + "(" + jsonStr + ");")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return ContentService.createTextOutput(jsonStr)
      .setMimeType(ContentService.MimeType.JSON);
  }

  // Handle Conference & Universal Chat message submission to KHSS_Database
  if (action === "recordChatMessage" || action === "saveChatMessage" || action === "chat") {
    var data = null;
    if (e && e.parameter && e.parameter.data) {
      try { data = JSON.parse(e.parameter.data); } catch (err) {}
    }
    if (!data && e && e.postData && e.postData.contents) {
      try { data = JSON.parse(e.postData.contents); } catch (err) {}
    }
    if (!data && e && e.parameter) {
      data = e.parameter;
    }

    var result = recordChatMessageToDatabase(data);
    var jsonStr = JSON.stringify(result);
    if (callback) {
      return ContentService.createTextOutput(callback + "(" + jsonStr + ");")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return ContentService.createTextOutput(jsonStr)
      .setMimeType(ContentService.MimeType.JSON);
  }

  // Handle batch chat message sync
  if (action === "batchRecordChatMessages" || action === "batchChats") {
    var dataList = null;
    if (e && e.parameter && e.parameter.data) {
      try { dataList = JSON.parse(e.parameter.data); } catch (err) {}
    }
    if (!dataList && e && e.postData && e.postData.contents) {
      try { dataList = JSON.parse(e.postData.contents); } catch (err) {}
    }
    var result = batchRecordChatMessages(dataList || []);
    var jsonStr = JSON.stringify(result);
    if (callback) {
      return ContentService.createTextOutput(callback + "(" + jsonStr + ");")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return ContentService.createTextOutput(jsonStr)
      .setMimeType(ContentService.MimeType.JSON);
  }

  // Handle Official Contact Email sync to KHSS_Database (cell B15 & D25)
  if (action === "updateContactEmail" || action === "setEmail") {
    var email = (e && e.parameter && e.parameter.email) ? e.parameter.email : null;
    if (!email && e && e.parameter && e.parameter.data) {
      try {
        var parsed = JSON.parse(e.parameter.data);
        email = parsed.email || parsed.officialEmail;
      } catch (err) {}
    }
    var result = updateContactEmailInDatabase(email);
    var jsonStr = JSON.stringify(result);
    if (callback) {
      return ContentService.createTextOutput(callback + "(" + jsonStr + ");")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return ContentService.createTextOutput(jsonStr)
      .setMimeType(ContentService.MimeType.JSON);
  }

  // Handle Daily Log submission to KHSS_Database
  if (action === "addDailyLog" || action === "logAction") {
    var data = null;
    if (e && e.parameter && e.parameter.data) {
      try { data = JSON.parse(e.parameter.data); } catch (err) {}
    }
    if (!data && e && e.postData && e.postData.contents) {
      try { data = JSON.parse(e.postData.contents); } catch (err) {}
    }
    if (!data && e && e.parameter) {
      data = e.parameter;
    }
    var result = addDailyLogToDatabase(data);
    var jsonStr = JSON.stringify(result);
    if (callback) {
      return ContentService.createTextOutput(callback + "(" + jsonStr + ");")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return ContentService.createTextOutput(jsonStr)
      .setMimeType(ContentService.MimeType.JSON);
  }

  // Handle Clearing / Resetting Daily Log
  if (action === "clearDailyLog" || action === "clearLogs") {
    var result = clearDailyLogFromApi();
    var jsonStr = JSON.stringify(result);
    if (callback) {
      return ContentService.createTextOutput(callback + "(" + jsonStr + ");")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return ContentService.createTextOutput(jsonStr)
      .setMimeType(ContentService.MimeType.JSON);
  }

  // Handle Cleaning Irrelevant & Duplicate Sync Logs from Daily Log
  if (action === "cleanDailyLogs" || action === "purgeIrrelevantLogs") {
    var result = cleanIrrelevantDailyLogsFromApi();
    var jsonStr = JSON.stringify(result);
    if (callback) {
      return ContentService.createTextOutput(callback + "(" + jsonStr + ");")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return ContentService.createTextOutput(jsonStr)
      .setMimeType(ContentService.MimeType.JSON);
  }

  // Handle user feedback & review submission to KHSS_Database (Feedback tab)
  if (action === "recordFeedback" || action === "submitFeedback") {
    var data = null;
    if (e && e.parameter && e.parameter.data) {
      try { data = JSON.parse(e.parameter.data); } catch (err) {}
    }
    if (!data && e && e.postData && e.postData.contents) {
      try { data = JSON.parse(e.postData.contents); } catch (err) {}
    }
    if (!data && e && e.parameter) {
      data = e.parameter;
    }
    var result = recordFeedbackToDatabase(data);
    var jsonStr = JSON.stringify(result);
    if (callback) {
      return ContentService.createTextOutput(callback + "(" + jsonStr + ");")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return ContentService.createTextOutput(jsonStr)
      .setMimeType(ContentService.MimeType.JSON);
  }

  // Handle user feedback threaded reply submission to KHSS_Database (Feedback tab)
  if (action === "recordFeedbackReply" || action === "submitFeedbackReply") {
    var data = null;
    if (e && e.parameter && e.parameter.data) {
      try { data = JSON.parse(e.parameter.data); } catch (err) {}
    }
    if (!data && e && e.postData && e.postData.contents) {
      try { data = JSON.parse(e.postData.contents); } catch (err) {}
    }
    if (!data && e && e.parameter) {
      data = e.parameter;
    }
    var result = recordFeedbackReplyToDatabase(data);
    var jsonStr = JSON.stringify(result);
    if (callback) {
      return ContentService.createTextOutput(callback + "(" + jsonStr + ");")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return ContentService.createTextOutput(jsonStr)
      .setMimeType(ContentService.MimeType.JSON);
  }

  // Handle Feedback Deletion from KHSS_Database
  if (action === "deleteFeedback" || action === "removeFeedback") {
    var data = null;
    if (e && e.parameter && e.parameter.data) {
      try { data = JSON.parse(e.parameter.data); } catch (err) {}
    }
    if (!data && e && e.postData && e.postData.contents) {
      try { data = JSON.parse(e.postData.contents); } catch (err) {}
    }
    if (!data && e && e.parameter) data = e.parameter;
    var result = deleteFeedbackFromDatabase(data);
    var jsonStr = JSON.stringify(result);
    if (callback) {
      return ContentService.createTextOutput(callback + "(" + jsonStr + ");")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return ContentService.createTextOutput(jsonStr)
      .setMimeType(ContentService.MimeType.JSON);
  }

  // Handle Threaded Reply Deletion from KHSS_Database
  if (action === "deleteFeedbackReply" || action === "removeFeedbackReply") {
    var data = null;
    if (e && e.parameter && e.parameter.data) {
      try { data = JSON.parse(e.parameter.data); } catch (err) {}
    }
    if (!data && e && e.postData && e.postData.contents) {
      try { data = JSON.parse(e.postData.contents); } catch (err) {}
    }
    if (!data && e && e.parameter) data = e.parameter;
    var result = deleteFeedbackReplyFromDatabase(data);
    var jsonStr = JSON.stringify(result);
    if (callback) {
      return ContentService.createTextOutput(callback + "(" + jsonStr + ");")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return ContentService.createTextOutput(jsonStr)
      .setMimeType(ContentService.MimeType.JSON);
  }

  // Handle Feedback / Reply Helpful Upvote in KHSS_Database
  if (action === "upvoteFeedback" || action === "likeFeedback" || action === "recordFeedbackUpvote") {
    var data = null;
    if (e && e.parameter && e.parameter.data) {
      try { data = JSON.parse(e.parameter.data); } catch (err) {}
    }
    if (!data && e && e.postData && e.postData.contents) {
      try { data = JSON.parse(e.postData.contents); } catch (err) {}
    }
    if (!data && e && e.parameter) data = e.parameter;
    var result = upvoteFeedbackInDatabase(data);
    var jsonStr = JSON.stringify(result);
    if (callback) {
      return ContentService.createTextOutput(callback + "(" + jsonStr + ");")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return ContentService.createTextOutput(jsonStr)
      .setMimeType(ContentService.MimeType.JSON);
  }

  // Handle Jobs & Career Opportunities CRUD
  if (action === "recordJob" || action === "recordJobComment" || action === "upvoteJob" || action === "deleteJob" || action === "deleteJobComment") {
    var data = null;
    if (e && e.postData && e.postData.contents) {
      try { var p = JSON.parse(e.postData.contents); data = (p && p.data !== undefined) ? p.data : p; } catch (err) {}
    }
    if (!data && e && e.parameter && e.parameter.data) {
      try { data = JSON.parse(e.parameter.data); } catch (err) {}
    }
    if (!data && e && e.parameter) data = e.parameter;
    var result = handleJobAction(action, data);
    var jsonStr = JSON.stringify(result);
    if (callback) {
      return ContentService.createTextOutput(callback + "(" + jsonStr + ");")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return ContentService.createTextOutput(jsonStr)
      .setMimeType(ContentService.MimeType.JSON);
  }

  // Handle Web App Webhook URL registration from webapp Super Admin Console
  if (action === "saveWebhookUrl" || action === "updateWebhookUrl") {
    var webhookUrl = (e && e.parameter && e.parameter.webhookUrl) ? e.parameter.webhookUrl : null;
    if (!webhookUrl && e && e.parameter && e.parameter.data) {
      try {
        var parsed = JSON.parse(e.parameter.data);
        webhookUrl = parsed.webhookUrl || parsed.url;
      } catch (err) {}
    }
    var result = saveWebhookUrlToDatabase(webhookUrl);
    var jsonStr = JSON.stringify(result);
    if (callback) {
      return ContentService.createTextOutput(callback + "(" + jsonStr + ");")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return ContentService.createTextOutput(jsonStr)
      .setMimeType(ContentService.MimeType.JSON);
  }

  // Handle Community File Upload to Google Drive Vault (Zero Extra Cost)
  if (action === "uploadCommunityFile" || action === "uploadFile" || action === "saveCommunityMedia") {
    var data = null;
    if (e && e.postData && e.postData.contents) {
      try { data = JSON.parse(e.postData.contents); } catch (err) {}
    }
    if (!data && e && e.parameter && e.parameter.data) {
      try { data = JSON.parse(e.parameter.data); } catch (err) {}
    }
    if (!data && e && e.parameter) {
      data = e.parameter;
    }

    var result = uploadCommunityFileToDrive(data);
    var jsonStr = JSON.stringify(result);
    if (callback) {
      return ContentService.createTextOutput(callback + "(" + jsonStr + ");")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return ContentService.createTextOutput(jsonStr)
      .setMimeType(ContentService.MimeType.JSON);
  }

  // Handle Fetching Community Files List
  if (action === "getCommunityFiles" || action === "listCommunityFiles") {
    var result = getCommunityFilesList();
    var jsonStr = JSON.stringify(result);
    if (callback) {
      return ContentService.createTextOutput(callback + "(" + jsonStr + ");")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return ContentService.createTextOutput(jsonStr)
      .setMimeType(ContentService.MimeType.JSON);
  }

  // Handle Super Admin Purge of Community Media to Reclaim Drive Storage
  if (action === "purgeCommunityMedia" || action === "clearMediaFiles") {
    var data = null;
    if (e && e.postData && e.postData.contents) {
      try { data = JSON.parse(e.postData.contents); } catch (err) {}
    }
    if (!data && e && e.parameter && e.parameter.data) {
      try { data = JSON.parse(e.parameter.data); } catch (err) {}
    }
    if (!data && e && e.parameter) {
      data = e.parameter;
    }

    var result = purgeCommunityMediaFiles(data);
    var jsonStr = JSON.stringify(result);
    if (callback) {
      return ContentService.createTextOutput(callback + "(" + jsonStr + ");")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return ContentService.createTextOutput(jsonStr)
      .setMimeType(ContentService.MimeType.JSON);
  }

  // Handle Super Admin Storage Stats Query
  if (action === "getStorageStats" || action === "storageMetrics") {
    var result = getStorageStatistics();
    var jsonStr = JSON.stringify(result);
    if (callback) {
      return ContentService.createTextOutput(callback + "(" + jsonStr + ");")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return ContentService.createTextOutput(jsonStr)
      .setMimeType(ContentService.MimeType.JSON);
  }

  // Handle ping & health test
  if (action === "ping") {
    var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
    var detectedServiceUrl = "";
    try { detectedServiceUrl = ScriptApp.getService().getUrl() || ""; } catch (e) {}
    var result = {
      status: "online",
      message: "KHSS_Database Cloud Sync Bridge is 100% active and connected",
      timestamp: Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss") + " IST",
      spreadsheetId: SpreadsheetApp.getActiveSpreadsheet().getId(),
      webhookUrl: detectedServiceUrl
    };
    var jsonStr = JSON.stringify(result);
    if (callback) {
      return ContentService.createTextOutput(callback + "(" + jsonStr + ");")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return ContentService.createTextOutput(jsonStr)
      .setMimeType(ContentService.MimeType.JSON);
  }

  // Default: Return overview metadata, official email & detected webhook URL
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var overviewSheet = ss.getSheetByName('Patron_&_Portal_Overview');
  var tocSheet = ss.getSheetByName('Table_of_Contents');
  var email = "";
  var detectedWebhook = "";

  if (overviewSheet) {
    email = overviewSheet.getRange('B15').getValue();
    var lastR = overviewSheet.getLastRow();
    for (var r = 1; r <= lastR; r++) {
      var val = String(overviewSheet.getRange(r, 2).getValue() || "").trim();
      if (val.indexOf("https://script.google.com/macros/s/") !== -1) {
        detectedWebhook = val;
        break;
      }
    }
  }
  if (!email && tocSheet) {
    email = tocSheet.getRange('D25').getValue();
  }
  email = (email || "").toString().trim();
  if (!email || email.indexOf("@") === -1) {
    email = "kamlavati72@yahoo.com";
  }
  if (!detectedWebhook) {
    try { detectedWebhook = ScriptApp.getService().getUrl() || ""; } catch (e) {}
  }

  var output = {
    status: "success",
    school: "Kamlavati Higher Secondary School, Sahupuram",
    officialEmail: email,
    webhookUrl: detectedWebhook,
    updatedAt: new Date().toISOString()
  };

  var jsonOut = JSON.stringify(output);
  if (callback) {
    return ContentService.createTextOutput(callback + "(" + jsonOut + ");")
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(jsonOut)
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Saves or updates the published Web App URL in Patron_&_Portal_Overview (Row 16)
 * so that any client browser visiting https://khss-alumni.pages.dev automatically discovers it!
 */
function saveWebhookUrlToDatabase(url) {
  if (!url || typeof url !== "string" || url.indexOf("script.google.com") === -1) {
    return { status: "error", message: "Invalid Web App URL" };
  }
  var clean = url.trim();
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var overviewSheet = ss.getSheetByName('Patron_&_Portal_Overview');
  if (!overviewSheet) {
    return { status: "error", message: "Patron_&_Portal_Overview sheet not found" };
  }

  var lastRow = overviewSheet.getLastRow();
  var foundRow = -1;
  for (var r = 1; r <= lastRow; r++) {
    var label = String(overviewSheet.getRange(r, 1).getValue() || "").trim();
    if (label.indexOf("Cloud Bridge Webhook") !== -1 || label.indexOf("Apps Script Web App") !== -1 || label.indexOf("Web App Webhook") !== -1) {
      foundRow = r;
      break;
    }
  }

  if (foundRow !== -1) {
    overviewSheet.getRange(foundRow, 2).setValue(clean);
  } else {
    var newR = lastRow + 1;
    overviewSheet.getRange(newR, 1).setValue("Cloud Bridge Webhook");
    overviewSheet.getRange(newR, 2).setValue(clean);
    overviewSheet.getRange(newR, 3).setValue("Auto-detected published Web App URL for instantaneous two-way sync across all users");
    overviewSheet.getRange(newR, 1, 1, 3).setFontFamily('Calibri').setFontSize(10);
  }

  // Also log to Daily_Log
  try {
    var logSheet = ss.getSheetByName('Daily_Log');
    if (logSheet) {
      var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
      var nowStr = Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss") + " IST";
      logSheet.appendRow([
        "LOG-" + String(Date.now()).slice(-6),
        nowStr,
        "Super Admin / System",
        "Webhook Configuration",
        "Patron_&_Portal_Overview",
        "Web App Webhook URL saved & connected: " + clean.substring(0, 45) + "... Instant bidirectional sync active for all users.",
        "Verified Active"
      ]);
    }
  } catch (e) {}

  return { status: "success", webhookUrl: clean, message: "Webhook URL saved in KHSS_Database successfully" };
}

/**
 * Helper dialog for spreadsheet owners to see and test their Web App Webhook URL
 */
function displayWebhookUrl() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var url = "";
  try {
    url = ScriptApp.getService().getUrl();
  } catch (e) {}

  if (url && url.indexOf("script.google.com") !== -1) {
    saveWebhookUrlToDatabase(url);
    var htmlOutput = HtmlService.createHtmlOutput(
      '<div style="font-family:Arial,sans-serif;padding:15px;line-height:1.6;">' +
      '<h3 style="color:#047857;margin-top:0;">✅ KHSS_Database Webhook URL Active</h3>' +
      '<p>This published Web App URL has been automatically recorded in <b>Patron_&_Portal_Overview</b> tab:</p>' +
      '<input type="text" value="' + url + '" readonly style="width:100%;padding:8px;font-size:12px;border:1px solid #059669;border-radius:4px;box-sizing:border-box;" onclick="this.select();">' +
      '<p style="font-size:12px;color:#4b5563;margin-top:10px;">All users on <a href="https://khss-alumni.pages.dev" target="_blank">khss-alumni.pages.dev</a> will automatically discover this URL for 100% instant bidirectional sync!</p>' +
      '</div>'
    ).setWidth(450).setHeight(220);
    SpreadsheetApp.getUi().showModalDialog(htmlOutput, '🔗 Web App Webhook URL');
  } else {
    SpreadsheetApp.getUi().alert('Notice: To get your Web App URL, click Deploy > New Deployment > Web app > Execute as Me > Anyone > Deploy.');
  }
}

/**
 * Appends or updates an alumnus record in the Alumni_Directory tab of KHSS_Database.
 */
function recordAlumnusToDatabase(data) {
  if (!data || !data.fullName) {
    return { status: "error", message: "Missing required alumni fields (fullName)" };
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var dirSheet = ss.getSheetByName('Alumni_Directory');
  if (!dirSheet) {
    return { status: "error", message: "Alumni_Directory tab not found" };
  }

  var batchYear = parseInt(data.batchYear, 10) || 2026;
  var regId = data.id || ("khss-" + batchYear + "-" + String(Date.now()).slice(-4));
  var dateStr = data.regDate || Utilities.formatDate(new Date(), Session.getScriptTimeZone() || "GMT+5:30", "dd-MM-yyyy");

  var decadeStr = "2020s Cohort";
  if (batchYear < 1980) decadeStr = "1970s Cohort";
  else if (batchYear < 1990) decadeStr = "1980s Cohort";
  else if (batchYear < 2000) decadeStr = "1990s Cohort";
  else if (batchYear < 2010) decadeStr = "2000s Cohort";
  else if (batchYear < 2020) decadeStr = "2010s Cohort";

  var contributionsStr = "";
  if (Array.isArray(data.contributions)) {
    contributionsStr = data.contributions.join("; ");
  } else if (data.contributions) {
    contributionsStr = String(data.contributions);
  }

  var isMentor = (data.availableMentor === "Yes" || contributionsStr.indexOf("Mentorship") !== -1) ? "Yes" : "No";

  var newRow = [
    regId,
    dateStr,
    data.salutation || "Mr.",
    data.fullName.trim(),
    data.degree || "Higher Secondary - Bio-Maths",
    batchYear,
    decadeStr,
    data.rollNo || "",
    data.mentorName || "Principal Mr. E. Stephen Paulasir & Faculty",
    data.specialization || "",
    data.currentDesignation || "Alumni Member",
    data.organization || "",
    data.sector || "Technology & Software",
    data.city || "",
    data.state || "Tamil Nadu",
    data.country || "India",
    data.email || "",
    data.phone || "",
    data.linkedin || "",
    isMentor,
    contributionsStr || "General Alumni Support",
    data.memoriesNote || "",
    "Verified Active"
  ];

  // Find target row: update existing row, replace first empty/template row, or append
  var lastRow = dirSheet.getLastRow();
  var targetRow = lastRow + 1;
  var isUpdate = false;

  var incomingPhoneDigits = String(data.phone || "").replace(/\D/g, "");
  var incomingLast10 = incomingPhoneDigits.length >= 10 ? incomingPhoneDigits.slice(-10) : incomingPhoneDigits;

  for (var r = 6; r <= lastRow; r++) {
    var existingId = String(dirSheet.getRange(r, 1).getValue() || "").trim();
    var existingName = String(dirSheet.getRange(r, 4).getValue() || "").trim();
    var existingEmail = String(dirSheet.getRange(r, 17).getValue() || "").trim();
    var existingPhoneRaw = String(dirSheet.getRange(r, 18).getValue() || "").trim();
    var existingPhoneDigits = existingPhoneRaw.replace(/\D/g, "");

    // 1. Check if modifying an existing alumnus by mobile number (last 10 digits or compound number)
    var phoneMatched = false;
    if (incomingLast10 && incomingLast10.length >= 7 && existingPhoneDigits) {
      if (existingPhoneDigits === incomingPhoneDigits ||
          existingPhoneDigits.slice(-10) === incomingLast10 ||
          existingPhoneDigits.indexOf(incomingLast10) !== -1) {
        phoneMatched = true;
      } else {
        var parts = existingPhoneRaw.split(/[\/,;&|]|\s{2,}/);
        for (var pIdx = 0; pIdx < parts.length; pIdx++) {
          var pDig = parts[pIdx].replace(/\D/g, "");
          if (pDig.length >= 7 && (pDig.slice(-10) === incomingLast10 || pDig === incomingPhoneDigits)) {
            phoneMatched = true;
            break;
          }
        }
      }
    }

    if (phoneMatched) {
      targetRow = r;
      if (existingId) {
        regId = existingId;
        newRow[0] = existingId;
      }
      isUpdate = true;
      break;
    }

    // 2. Check if modifying an existing alumnus by ID
    if (existingId && data.id && existingId.toLowerCase() === String(data.id).toLowerCase()) {
      targetRow = r;
      regId = existingId;
      newRow[0] = existingId;
      isUpdate = true;
      break;
    }

    // 3. Check by Email
    if (existingEmail && data.email && existingEmail.toLowerCase() === String(data.email).toLowerCase()) {
      targetRow = r;
      if (existingId) {
        regId = existingId;
        newRow[0] = existingId;
      }
      isUpdate = true;
      break;
    }

    // 4. Check by Full Name
    if (existingName && existingName.toLowerCase() === data.fullName.trim().toLowerCase()) {
      targetRow = r;
      if (existingId) {
        regId = existingId;
        newRow[0] = existingId;
      }
      isUpdate = true;
      break;
    }

    // 5. Replace placeholder template row if any
    if (existingId.indexOf("KHSS-NEW-") === 0 && (!existingName || existingName.length < 2)) {
      targetRow = r;
      break;
    }
  }

  dirSheet.getRange(targetRow, 1, 1, newRow.length).setValues([newRow])
    .setFontFamily('Calibri').setFontSize(10);
  dirSheet.setRowHeight(targetRow, 22);

  // Record audit trail entry in Daily_Log
  var logSheet = ss.getSheetByName('Daily_Log');
  if (logSheet) {
    var logLastRow = logSheet.getLastRow();
    var logTargetRow = logLastRow + 1;
    var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
    var nowStr = Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss") + " IST";
    var logDesc = isUpdate
      ? "Auto-Captured & Updated existing directory profile for " + data.salutation + " " + data.fullName + " (ID: " + regId + ", " + batchYear + " Batch) without duplication. Synced to KHSS_Database."
      : "Registered " + data.salutation + " " + data.fullName + " (" + batchYear + " Batch, " + (data.degree || "") + ") from " + (data.city || "") + ", " + (data.country || "") + ". Synced to KHSS_Database.";

    var logEntry = [
      "LOG-" + String(Date.now()).slice(-6),
      nowStr,
      "Super Admin (vira)",
      "Alumni Registration",
      "Alumni_Directory",
      logDesc,
      "Verified Active"
    ];
    logSheet.getRange(logTargetRow, 1, 1, logEntry.length).setValues([logEntry])
      .setFontFamily('Calibri').setFontSize(10);
    logSheet.setRowHeight(logTargetRow, 24);
  }

  // Refresh Table of Contents KPI cards
  try {
    refreshTableOfContents();
  } catch (e) {}

  return {
    status: "success",
    message: "Alumnus successfully recorded in KHSS_Database",
    regId: regId,
    row: targetRow
  };
}

/**
 * Appends a Memory Wall tribute to the Memories_&_Tributes tab in KHSS_Database.
 */
function recordMemoryToDatabase(data) {
  if (!data || (!data.text && !data.story) || !data.author) {
    return { status: "error", message: "Missing required memory fields (author, text)" };
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var memSheet = ss.getSheetByName('Memories_&_Tributes');
  if (!memSheet) {
    return { status: "error", message: "Memories_&_Tributes tab not found" };
  }

  var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
  var now = new Date();
  var dateStr = Utilities.formatDate(now, timeZone, "dd-MM-yyyy");
  var nowStr = Utilities.formatDate(now, timeZone, "yyyy-MM-dd HH:mm:ss") + " IST";
  var memId = data.id || ("mem-" + String(Date.now()).slice(-4));
  var textContent = (data.text || data.story || "").trim();

  // If photo is attached, upload directly to My Drive > VIRA > Apps > Databases > Alumni > KHSS > Media
  var fileId = "";
  var driveViewUrl = "";
  if (data.base64Data || data.dataUrl) {
    try {
      var uploadRes = uploadCommunityFileToDrive({
        base64Data: data.base64Data || data.dataUrl,
        mimeType: data.mimeType || "image/jpeg",
        fileName: data.fileName || (memId + ".jpg"),
        uploaderName: data.author,
        category: data.category || "Sahupuram Memory"
      });
      if (uploadRes && uploadRes.fileId) {
        fileId = uploadRes.fileId;
        driveViewUrl = uploadRes.viewUrl || uploadRes.driveViewUrl;
      }
    } catch (upErr) {}
  }

  var lastRow = memSheet.getLastRow();
  var targetRow = lastRow + 1;

  var newRow = [
    memId,
    data.author.trim(),
    data.batch || "Sahupuram Alumni",
    data.location || "Tamil Nadu, India",
    textContent,
    dateStr,
    (driveViewUrl ? ("Photo: " + driveViewUrl) : "Published on Wall")
  ];

  memSheet.getRange(targetRow, 1, 1, newRow.length).setValues([newRow])
    .setFontFamily('Calibri').setFontSize(10);
  memSheet.setRowHeight(targetRow, 24);

  // Record audit log
  var logSheet = ss.getSheetByName('Daily_Log');
  if (logSheet) {
    logSheet.appendRow([
      "LOG-" + String(Date.now()).slice(-6),
      nowStr,
      "Community Member",
      "Memory Wall Tribute",
      "Memories_&_Tributes",
      "New memory tribute submitted by " + data.author + " (" + (data.batch || "") + "). Synced to KHSS_Database.",
      "Verified Active"
    ]);
  }

  // Refresh Table of Contents KPI cards
  try { refreshTableOfContents(); } catch (e) {}

  return { status: "success", id: memId, fileId: fileId, viewUrl: driveViewUrl, message: "Memory tribute recorded into Memories_&_Tributes" };
}

/**
 * Deletes a Memory and its Google Drive Media file (Super Admin Moderation).
 */
function deleteMemoryFromDatabase(data) {
  var id = (data && (data.id || data.memoryId)) ? (data.id || data.memoryId) : null;
  var fileId = (data && data.fileId) ? data.fileId : null;
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Memories_&_Tributes');
  var deleted = false;
  if (sheet && id) {
    var rows = sheet.getDataRange().getValues();
    for (var i = rows.length - 1; i >= 1; i--) {
      if (String(rows[i][0]).toLowerCase() === String(id).toLowerCase() || (rows[i][4] && String(rows[i][4]).indexOf(String(id)) > -1)) {
        sheet.deleteRow(i + 1);
        deleted = true;
        break;
      }
    }
  }
  if (fileId) {
    try {
      DriveApp.getFileById(fileId).setTrashed(true);
    } catch (e) {}
  }
  try { refreshTableOfContents(); } catch (e) {}
  return { status: "success", deleted: deleted, message: "Memory and associated media deleted successfully" };
}

/**
 * Appends or updates a verified mobile number in the Mobile_Auth_Registry and Daily_Log tabs of KHSS_Database.
 */
function recordMobileVerificationToDatabase(data) {
  if (!data || !data.phone) {
    return { status: "error", message: "Missing required mobile number" };
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var authSheet = ss.getSheetByName('Mobile_Auth_Registry');
  if (!authSheet) {
    authSheet = setupMobileAuthRegistryTab();
  }

  var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
  var now = new Date();
  var timestampStr = data.timestamp || (Utilities.formatDate(now, timeZone, "dd-MM-yyyy HH:mm:ss") + " IST");
  var phoneStr = String(data.phone).trim();
  var cleanPhone = phoneStr.replace(/\D/g, "");
  var countryCode = data.countryCode || "+91";
  var status = data.status || "Verified (Alumnus)";
  var alumnusId = data.alumnusId || "Pending Binding";
  var fullName = data.fullName || (data.name ? data.name : "New Alumnus");
  var streamBatch = data.batchYear ? (data.batchYear + " " + (data.degree || data.stream || "HSC")) : (data.stream || "Alumni Network");
  var syncState = "Live Synced & Verified";

  // Look up Alumni_Directory to auto-bind existing directory record if alumnusId is pending
  if (!data.alumnusId || alumnusId === "Pending Binding") {
    var dirSheet = ss.getSheetByName('Alumni_Directory');
    if (dirSheet) {
      var dirLastRow = dirSheet.getLastRow();
      for (var dr = 6; dr <= dirLastRow; dr++) {
        var dpRaw = String(dirSheet.getRange(dr, 18).getValue() || "");
        var dpDigits = dpRaw.replace(/\D/g, "");
        if (dpDigits && cleanPhone && (dpDigits === cleanPhone || dpDigits.slice(-10) === cleanPhone.slice(-10) || dpDigits.indexOf(cleanPhone.slice(-10)) !== -1)) {
          alumnusId = String(dirSheet.getRange(dr, 1).getValue() || alumnusId);
          fullName = String(dirSheet.getRange(dr, 4).getValue() || fullName);
          var bYear = dirSheet.getRange(dr, 6).getValue();
          var deg = dirSheet.getRange(dr, 5).getValue();
          if (bYear) streamBatch = bYear + " " + deg;
          status = "Verified (Alumnus)";
          break;
        }
      }
    }
  }

  var lastRow = authSheet.getLastRow();
  var foundRow = -1;
  var emptyRow = -1;

  for (var r = 6; r <= Math.max(lastRow, 6); r++) {
    var existingPhone = String(authSheet.getRange(r, 3).getValue() || "").replace(/\D/g, "");
    var existingId = String(authSheet.getRange(r, 1).getValue() || "").trim();

    if (existingPhone && cleanPhone && (existingPhone === cleanPhone || existingPhone.slice(-10) === cleanPhone.slice(-10))) {
      foundRow = r;
      break;
    }
    if (emptyRow === -1 && (!existingPhone && !existingId)) {
      emptyRow = r;
    }
  }

  var authId = "AUTH-" + Utilities.formatDate(now, timeZone, "yyyy") + "-" + String(Date.now()).slice(-4);
  var targetRow = -1;

  if (foundRow !== -1) {
    targetRow = foundRow;
    authSheet.getRange(targetRow, 2).setValue(timestampStr);
    if (phoneStr && phoneStr.indexOf("+") === 0) {
      authSheet.getRange(targetRow, 3).setNumberFormat('@').setValue(phoneStr);
    }
    authSheet.getRange(targetRow, 4).setNumberFormat('@').setValue(countryCode);
    authSheet.getRange(targetRow, 5).setValue(status);
    if (alumnusId !== "Pending Binding") authSheet.getRange(targetRow, 6).setValue(alumnusId);
    if (fullName !== "New Alumnus") authSheet.getRange(targetRow, 7).setValue(fullName);
    if (streamBatch !== "Alumni Network") authSheet.getRange(targetRow, 8).setValue(streamBatch);
    authSheet.getRange(targetRow, 9).setValue(syncState);
  } else {
    targetRow = (emptyRow !== -1) ? emptyRow : (lastRow < 5 ? 6 : lastRow + 1);
    var newRow = [
      authId,
      timestampStr,
      phoneStr,
      countryCode,
      status,
      alumnusId,
      fullName,
      streamBatch,
      syncState
    ];
    authSheet.getRange(targetRow, 1, 1, newRow.length).setValues([newRow])
      .setFontFamily('Calibri').setFontSize(10);
    authSheet.getRange(targetRow, 3).setNumberFormat('@').setValue(phoneStr);
    authSheet.getRange(targetRow, 4).setNumberFormat('@').setValue(countryCode);
    authSheet.setRowHeight(targetRow, 24);
  }

  // Record audit log in Daily_Log
  var logSheet = ss.getSheetByName('Daily_Log');
  if (logSheet) {
    logSheet.appendRow([
      "LOG-" + String(Date.now()).slice(-6),
      timestampStr,
      fullName + " (Mobile Auth)",
      "Mobile Verification",
      "Mobile_Auth_Registry",
      "Mobile number " + phoneStr + " (" + fullName + ") verified and bound to " + alumnusId + ". Instant cloud sync active.",
      "Verified Active"
    ]);
  }

  return {
    status: "success",
    id: (foundRow !== -1) ? authSheet.getRange(foundRow, 1).getValue() : authId,
    phone: phoneStr,
    fullName: fullName,
    row: targetRow,
    message: "Mobile verification recorded into KHSS_Database successfully"
  };
}

/**
 * Updates the official contact email in Table_of_Contents (cell D25)
 * and Patron_&_Portal_Overview (cell B15).
 */
function updateContactEmailInDatabase(email) {
  if (!email || email.indexOf("@") === -1) {
    return { status: "error", message: "Invalid email address" };
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var overviewSheet = ss.getSheetByName('Patron_&_Portal_Overview');
  var tocSheet = ss.getSheetByName('Table_of_Contents');

  if (overviewSheet) {
    overviewSheet.getRange('B15').setValue(email.trim());
  }
  if (tocSheet) {
    tocSheet.getRange('D25').setValue('📧 ' + email.trim() + ' (+91 94899 36133 / 04639-280227)');
  }

  var logSheet = ss.getSheetByName('Daily_Log');
  if (logSheet) {
    var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
    var nowStr = Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss") + " IST";
    logSheet.appendRow([
      "LOG-" + String(Date.now()).slice(-6),
      nowStr,
      "Super Admin (vira)",
      "Email Update",
      "Patron_&_Portal_Overview",
      "Official school contact email updated to: " + email + ". Synced from KHSS Web Portal.",
      "Verified Active"
    ]);
  }

  return {
    status: "success",
    email: email.trim(),
    message: "Contact email updated across KHSS_Database sheets"
  };
}

/**
 * Appends a log entry to Daily_Log tab.
 */
function addDailyLogToDatabase(data) {
  if (!data || !data.desc) {
    return { status: "error", message: "Missing required log description" };
  }
  var desc = String(data.desc).trim();
  var cat = String(data.category || "").trim();
  var title = String(data.title || "").trim();

  // Completely reject automated sync noise, polling, and email repetition
  var catLower = cat.toLowerCase();
  var descLower = desc.toLowerCase();
  var titleLower = title.toLowerCase();

  if (catLower === "sync event" || catLower === "polling" || catLower === "heartbeat") {
    return { status: "ignored", message: "Routine sync events omitted from audit trail" };
  }
  if (titleLower.indexOf("sync event") !== -1 || titleLower.indexOf("contact email sync") !== -1 || titleLower.indexOf("email synchronized") !== -1) {
    return { status: "ignored", message: "Routine email sync omitted from audit trail" };
  }
  if (descLower.indexOf("official contact email updated to") !== -1 && (descLower.indexOf("live sync") !== -1 || descLower.indexOf("sync event") !== -1 || descLower.indexOf("synchronized with portal footer") !== -1 || descLower.indexOf("khss_database") !== -1 || descLower.indexOf("khss_server") !== -1)) {
    return { status: "ignored", message: "Routine email live sync omitted from audit trail" };
  }
  if (desc.indexOf("Live Sync") !== -1 && desc.indexOf("Official Contact Email") !== -1) {
    return { status: "ignored", message: "Automated sync log ignored to prevent spam" };
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var logSheet = ss.getSheetByName('Daily_Log');
  if (!logSheet) {
    return { status: "error", message: "Daily_Log tab not found" };
  }

  // Deduplicate against the most recent rows to ensure no irrelevant duplicate logs
  var lastRow = logSheet.getLastRow();
  if (lastRow >= 6) {
    var checkRows = Math.min(10, lastRow - 5);
    var startRow = lastRow - checkRows + 1;
    var recentDescs = logSheet.getRange(startRow, 6, checkRows, 1).getValues();
    for (var i = 0; i < recentDescs.length; i++) {
      if (String(recentDescs[i][0]).trim() === desc) {
        return { status: "ignored_duplicate", message: "Identical log already exists" };
      }
    }
  }

  var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
  var nowStr = Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss") + " IST";
  var logId = data.id || ("LOG-" + String(Date.now()).slice(-6));

  logSheet.appendRow([
    logId,
    data.time || nowStr,
    data.role || "Super Admin (vira)",
    data.category || "Administrative Modification",
    data.target || "KHSS_Database",
    desc,
    data.status || "Verified Active"
  ]);

  return {
    status: "success",
    id: logId,
    message: "Daily log entry successfully appended to KHSS_Database"
  };
}

/**
 * Appends or updates a chat message in the "Chat" tab of KHSS_Database.
 */
function recordChatMessageToDatabase(data) {
  if (!data || (!data.text && !data.media)) {
    return { status: "error", message: "Missing required chat content" };
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var chatSheet = ss.getSheetByName('Chat');
  if (!chatSheet) {
    chatSheet = setupChatTab();
  }

  var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
  var now = new Date();
  var timestampStr = data.timeStr || (Utilities.formatDate(now, timeZone, "dd-MM-yyyy HH:mm:ss") + " IST");
  var msgId = data.id || ("msg-" + Date.now() + "-" + Math.random().toString(36).substr(2, 4));

  var roomId = data.roomId || "khss-general";
  var channelName = data.channelName || ("#" + roomId);
  var senderName = data.senderName || "Alumni Member";
  var senderRole = data.senderRole || "Kamlavati Fraternity";
  var senderPhone = data.senderPhone || "";
  var content = data.text || (data.voiceTranscript ? ("[Voice Note] " + data.voiceTranscript) : "");
  var msgType = data.type || (data.isVoiceNote ? "Voice Note" : (data.attachments && data.attachments.length > 0 ? "Attachment" : "Text"));
  var media = data.media || (data.voiceDuration ? (data.voiceDuration + "s Voice Note") : (data.attachments && data.attachments.length > 0 ? (data.attachments[0].name || data.attachments[0].url || "") : ""));
  var reactions = data.reactions || "";
  if (typeof reactions === "object") {
    reactions = Object.keys(reactions).map(function(k) { return k + ": " + reactions[k]; }).join("; ");
  }
  var status = data.status || "Delivered & Synced";

  var newRow = [
    msgId,
    timestampStr,
    roomId,
    channelName,
    senderName,
    senderRole,
    senderPhone,
    content,
    msgType,
    media,
    reactions,
    status
  ];

  var lastRow = chatSheet.getLastRow();
  var targetRow = lastRow + 1;

  // Search if updating existing message (e.g. edit, reaction, status update)
  for (var r = 6; r <= lastRow; r++) {
    var existingId = String(chatSheet.getRange(r, 1).getValue() || "").trim();
    if (existingId && existingId.toLowerCase() === msgId.toLowerCase()) {
      targetRow = r;
      break;
    }
    if (existingId.indexOf("msg-live-sync-") === 0) {
      targetRow = r;
      break;
    }
  }

  chatSheet.getRange(targetRow, 1, 1, newRow.length).setValues([newRow])
    .setFontFamily('Calibri').setFontSize(10);
  chatSheet.setRowHeight(targetRow, 30);

  // Optional: Record audit log in Daily_Log
  var logSheet = ss.getSheetByName('Daily_Log');
  if (logSheet) {
    var nowStr = Utilities.formatDate(now, timeZone, "yyyy-MM-dd HH:mm:ss") + " IST";
    logSheet.appendRow([
      "LOG-" + String(Date.now()).slice(-6),
      nowStr,
      senderName,
      "Conference & Chat Message",
      "Chat",
      "Message [" + msgId + "] posted in " + channelName + " by " + senderName + " (" + senderRole + "). Instant cloud sync active.",
      "Verified Active"
    ]);
  }

  return {
    status: "success",
    id: msgId,
    row: targetRow,
    message: "Chat message recorded into KHSS_Database successfully"
  };
}

/**
 * Batch records multiple chat messages.
 */
function batchRecordChatMessages(dataList) {
  if (!Array.isArray(dataList)) return { status: "error", message: "Expected array of messages" };
  var results = [];
  for (var i = 0; i < dataList.length; i++) {
    results.push(recordChatMessageToDatabase(dataList[i]));
  }
  return { status: "success", count: results.length };
}

/**
 * Ensures Row 18 of Table_of_Contents is linked directly to the Feedbacks tab.
 */
function ensureFeedbackRowInTableOfContents(tocSheet) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!tocSheet) {
    tocSheet = ss.getSheetByName('Table_of_Contents');
    if (!tocSheet) return;
  }

  var fbSheet = ss.getSheetByName('Feedbacks') || ss.getSheetByName('Feedback');
  if (!fbSheet) {
    setupFeedbackTab();
    fbSheet = ss.getSheetByName('Feedbacks') || ss.getSheetByName('Feedback');
  }

  var fbSheetId = fbSheet ? fbSheet.getSheetId() : null;
  var linkFormula = (fbSheetId !== null)
    ? '=HYPERLINK("#gid=' + fbSheetId + '", "👉 Open Feedback & Reviews")'
    : '=HYPERLINK("#\'Feedbacks\'!A1", "👉 Open Feedback & Reviews")';

  var row18Data = [
    '9. Feedback & Community Discussions',
    linkFormula,
    'Alumni, students, and community feedback registry, 5-star ratings, suggestions, and threaded peer discussions synced live from KHSS webapp.',
    'Feedback / Reply ID, Timestamp, Entry Type, Parent ID, Author Name, Role, Alumni ID, Batch & Stream, Rating, Category, Review Content, Upvotes, Status',
    'All Alumni, Students, Teachers, Principal & Webmaster',
    '• Review user feedback\n• Monitor platform ratings\n• Engage in threaded discussions'
  ];

  tocSheet.getRange(18, 1, 1, 6).setValues([row18Data]);

  tocSheet.getRange('A18').setFontFamily('Calibri').setFontSize(10).setFontWeight('bold').setFontColor('#0f172a').setBackground('#f8fafc');
  var b18 = tocSheet.getRange('B18');
  b18.setFontFamily('Calibri').setFontSize(10).setFontWeight('bold').setFontColor('#1e3a8a').setBackground('#fef3c7')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  if (fbSheetId !== null) {
    try {
      var rt = SpreadsheetApp.newRichTextValue()
        .setText("👉 Open Feedback & Reviews")
        .setLinkUrl("#gid=" + fbSheetId)
        .build();
      b18.setRichTextValue(rt);
    } catch (e) {}
  }
  tocSheet.getRange('C18').setFontFamily('Calibri').setFontSize(10).setFontColor('#1f2937').setWrap(true).setBackground('#f8fafc');
  tocSheet.getRange('D18').setFontFamily('Calibri').setFontSize(9).setFontColor('#374151').setWrap(true).setBackground('#f8fafc');
  tocSheet.getRange('E18').setFontFamily('Calibri').setFontSize(9.5).setFontColor('#1f2937').setWrap(true).setBackground('#f8fafc');
  tocSheet.getRange('F18').setFontFamily('Calibri').setFontSize(9).setFontColor('#1e40af').setWrap(true).setBackground('#f8fafc');
  tocSheet.setRowHeight(18, 50);
}

/**
 * Ensures the "Feedbacks" tab exists in Google Sheets and sets up headers, seed data, and formatting.
 */
function setupFeedbackTab() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Feedbacks') || ss.getSheetByName('Feedback');
  if (!sheet) {
    sheet = ss.insertSheet('Feedbacks');
  }

  // Title Banner
  sheet.getRange('A1:N1').merge();
  sheet.getRange('A1').setValue('KAMLAVATI HIGHER SECONDARY SCHOOL (KHSS) • FEEDBACK & COMMUNITY DISCUSSIONS')
    .setFontFamily('Calibri').setFontSize(14).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#0f172a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(1, 35);

  sheet.getRange('A2:N2').merge();
  sheet.getRange('A2').setValue('Alumni & Student 5-Star Reviews, Constructive Platform Feedback & Threaded Community Discussions | Instant Bidirectional Sync')
    .setFontFamily('Calibri').setFontSize(10.5).setFontWeight('bold')
    .setFontColor('#0f172a').setBackground('#fef08a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(2, 24);

  // Return button / Navigation tip
  sheet.getRange('A3:B3').merge();
  var tocSheet = ss.getSheetByName('Table_of_Contents');
  var tocGid = tocSheet ? tocSheet.getSheetId() : null;
  var tocLink = tocGid !== null ? '=HYPERLINK("#gid=' + tocGid + '", "🔙 Back to Table of Contents")' : '=HYPERLINK("#\'Table_of_Contents\'!A1", "🔙 Back to Table of Contents")';
  sheet.getRange('A3').setFormula(tocLink)
    .setFontFamily('Calibri').setFontSize(10).setFontWeight('bold')
    .setFontColor('#1e3a8a').setBackground('#dbeafe')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');

  sheet.getRange('C3:N3').merge();
  sheet.getRange('C3').setValue('💡 Tip: Ratings, reviews, and community discussion replies posted in the KHSS portal are permanently synchronized here in real time.')
    .setFontFamily('Calibri').setFontSize(9.5).setFontStyle('italic')
    .setFontColor('#1e3a8a').setBackground('#eff6ff')
    .setVerticalAlignment('middle');
  sheet.setRowHeight(3, 24);

  var headers = [
    'Feedback / Reply ID', 'Timestamp (IST)', 'Entry Type', 'Parent Feedback ID',
    'Author Name', 'Author Role / Status', 'Alumni ID', 'Stream & Batch',
    'Star Rating', 'Category / Topic', 'Review / Reply Content', 'Helpful Upvotes',
    'Sync & Verification State', 'Shared Media / Attachments (JSON)'
  ];
  sheet.getRange(5, 1, 1, headers.length).setValues([headers])
    .setFontFamily('Calibri').setFontSize(10).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#1e3a8a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(5, 28);

  // Inject KHSS seed feedbacks & threaded replies if empty
  if (sheet.getLastRow() <= 5) {
    var seedRows = [
      [
        'FB-1001', '2026-11-15 10:15:00 IST', 'Feedback / Review', '-',
        'Dr. Meenakshi Sundaram K', 'Distinguished Alumni / Research Scientist', 'KHSS-1994-001', '1994 HSC Computer Science',
        '5 / 5 ⭐⭐⭐⭐⭐', 'Platform Experience',
        'The instant zero-duplicate profile capture worked like a charm! Sahupuram memories wall brought back tears of joy.',
        14, 'Live & Published'
      ],
      [
        'FB-REP-101', '2026-11-15 11:00:00 IST', 'Threaded Reply', 'FB-1001',
        'Mr. E. Stephen Paulasir', 'Principal & Patron', 'KHSS-FAC-001', 'School Administration',
        '-', 'Discussion Reply',
        'Hearty congratulations Meenakshi Sundaram! It is our greatest pride to see alumni from our 1994 batch contributing globally.',
        8, 'Live & Published'
      ],
      [
        'FB-1002', '2026-11-15 12:30:00 IST', 'Feedback / Review', '-',
        'Er. A. Vignesh Kumar', 'Senior DevOps Engineer / Alumni Coordinator', 'KHSS-2012-042', '2012 CBSE Class 12',
        '5 / 5 ⭐⭐⭐⭐⭐', 'Conference & Chat',
        'WebRTC conference room audio works flawlessly even on low bandwidth across mobile networks. Great platform for batch meetups!',
        11, 'Live & Published'
      ],
      [
        'FB-REP-102', '2026-11-15 13:10:00 IST', 'Threaded Reply', 'FB-1002',
        'Mr. S. Veerabagu', 'Senior Faculty • Physics & Robotics', 'KHSS-FAC-002', 'Department of Physics',
        '-', 'Discussion Reply',
        'Glad to hear Vignesh! We are planning department-wise interactive mentorship rooms next month.',
        6, 'Live & Published'
      ],
      [
        'FB-1003', '2026-11-15 14:00:00 IST', 'Feedback / Review', '-',
        'R. Karthikeyan', 'Chartered Accountant / Batch Representative', 'KHSS-2018-019', '2018 HSC Commerce',
        '5 / 5 ⭐⭐⭐⭐⭐', 'Navigation & Portal',
        'Intuitive Swiggy-style navigation and instant Google Sheets sync. Highly recommended for all KHSS batches!',
        9, 'Live & Published'
      ],
      [
        'FB-1004', '2026-11-15 15:45:00 IST', 'Feedback / Review', '-',
        'S. Ananya', 'Medical Scholar / Alumna', 'KHSS-2022-088', '2022 HSC Bio-Maths',
        '5 / 5 ⭐⭐⭐⭐⭐', 'Mentorship Hub',
        'Connecting with senior alumni currently studying in IITs and NITs through mentorship tracks has been a game changer for current students.',
        7, 'Live & Published'
      ]
    ];

    sheet.getRange(6, 1, seedRows.length, headers.length).setValues(seedRows)
      .setFontFamily('Calibri').setFontSize(10);
    for (var r = 0; r < seedRows.length; r++) {
      sheet.setRowHeight(6 + r, 24);
      if (r % 2 === 1) {
        sheet.getRange(6 + r, 1, 1, headers.length).setBackground('#f8fafc');
      }
    }
  }

  // Ensure TOC row 18 is synchronized
  if (tocSheet) {
    ensureFeedbackRowInTableOfContents(tocSheet);
  }

  return sheet;
}

/**
 * Records a new feedback / review or updates an existing one into the Feedbacks tab in Google Sheets.
 */
function recordFeedbackToDatabase(data) {
  if (!data || (!data.content && !data.text)) {
    return { status: "error", message: "Missing required feedback content" };
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Feedbacks') || ss.getSheetByName('Feedback') || setupFeedbackTab();

  var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
  var now = new Date();
  var nowStr = Utilities.formatDate(now, timeZone, "yyyy-MM-dd HH:mm:ss") + " IST";
  var fbId = data.id || ("FB-" + String(Date.now()).slice(-6));
  var authorName = data.authorName || data.author || "Alumni Reviewer";
  var authorRole = data.authorType || data.authorRole || (data.alumnusId ? "Registered Alumni" : "Guest / Anonymous");
  var alumnusId = data.alumnusId || "-";
  var batchDegree = data.batchDegree || data.batch || "Kamlavati School Alumni";
  var ratingNum = parseInt(data.rating, 10) || 5;
  var stars = "";
  for (var s = 0; s < ratingNum; s++) { stars += "⭐"; }
  var ratingStr = ratingNum + " / 5 " + stars;
  var category = data.category || "Platform Experience";
  var content = (data.content || data.text || "").trim();
  var upvotes = parseInt(data.upvotes, 10) || 0;
  var status = data.status || "Verified Published";
  var attachmentsJson = "";
  if (data.attachments) {
    attachmentsJson = typeof data.attachments === "string" ? data.attachments : JSON.stringify(data.attachments);
  }

  var newRow = [
    fbId,
    nowStr,
    "Feedback / Review",
    "-",
    authorName,
    authorRole,
    alumnusId,
    batchDegree,
    ratingStr,
    category,
    content,
    upvotes,
    status,
    attachmentsJson
  ];

  var lastRow = sheet.getLastRow();
  var targetRow = lastRow + 1;

  // Search if updating an existing feedback entry (e.g., upvote increment or content update)
  for (var r = 6; r <= lastRow; r++) {
    var existingId = String(sheet.getRange(r, 1).getValue() || "").trim();
    if (existingId && existingId.toLowerCase() === fbId.toLowerCase()) {
      targetRow = r;
      break;
    }
  }

  sheet.getRange(targetRow, 1, 1, newRow.length).setValues([newRow])
    .setFontFamily('Calibri').setFontSize(10);
  sheet.setRowHeight(targetRow, 26);

  // Record audit log in Daily_Log
  var logSheet = ss.getSheetByName('Daily_Log');
  if (logSheet) {
    logSheet.appendRow([
      "LOG-" + String(Date.now()).slice(-6),
      nowStr,
      authorName,
      "Feedback & Review",
      "Feedbacks",
      "Feedback [" + fbId + "] (" + ratingNum + " stars - " + category + ") submitted by " + authorName + ". Synced to KHSS_Database in Google Drive.",
      "Verified Active"
    ]);
  }

  return {
    status: "success",
    id: fbId,
    row: targetRow,
    message: "Feedback recorded into KHSS_Database (Feedbacks tab) successfully"
  };
}

/**
 * Records a threaded community discussion reply into the Feedbacks tab in Google Sheets.
 */
function recordFeedbackReplyToDatabase(data) {
  if (!data || (!data.replyContent && !data.content && !data.text)) {
    return { status: "error", message: "Missing required reply content" };
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Feedbacks') || ss.getSheetByName('Feedback') || setupFeedbackTab();

  var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
  var now = new Date();
  var nowStr = Utilities.formatDate(now, timeZone, "yyyy-MM-dd HH:mm:ss") + " IST";
  var replyId = data.replyId || data.id || ("REPLY-" + String(Date.now()).slice(-6));
  var parentFeedbackId = data.feedbackId || data.parentId || "-";
  var replyAuthor = data.replyAuthor || data.authorName || data.author || "Community Member";
  var authorRole = data.authorType || data.authorRole || (data.alumnusId ? "Registered Alumni" : "Guest / Anonymous");
  var alumnusId = data.alumnusId || "-";
  var batchDegree = data.batchDegree || data.batch || "Kamlavati School Alumni";
  var content = (data.replyContent || data.content || data.text || "").trim();
  var upvotes = parseInt(data.upvotes, 10) || 0;
  var status = data.status || "Verified Published";
  var attachmentsJson = "";
  if (data.attachments) {
    attachmentsJson = typeof data.attachments === "string" ? data.attachments : JSON.stringify(data.attachments);
  }

  var newRow = [
    replyId,
    nowStr,
    "Threaded Reply",
    parentFeedbackId,
    replyAuthor,
    authorRole,
    alumnusId,
    batchDegree,
    "-",
    "Discussion Reply",
    content,
    upvotes,
    status,
    attachmentsJson
  ];

  var lastRow = sheet.getLastRow();
  var targetRow = lastRow + 1;

  // Search if updating existing reply
  for (var r = 6; r <= lastRow; r++) {
    var existingId = String(sheet.getRange(r, 1).getValue() || "").trim();
    if (existingId && existingId.toLowerCase() === replyId.toLowerCase()) {
      targetRow = r;
      break;
    }
  }

  sheet.getRange(targetRow, 1, 1, newRow.length).setValues([newRow])
    .setFontFamily('Calibri').setFontSize(10);
  sheet.setRowHeight(targetRow, 24);

  // Record audit log in Daily_Log
  var logSheet = ss.getSheetByName('Daily_Log');
  if (logSheet) {
    logSheet.appendRow([
      "LOG-" + String(Date.now()).slice(-6),
      nowStr,
      replyAuthor,
      "Threaded Discussion Reply",
      "Feedbacks",
      "Reply [" + replyId + "] added to thread [" + parentFeedbackId + "] by " + replyAuthor + ". Synced to KHSS_Database in Google Drive.",
      "Verified Active"
    ]);
  }

  return {
    status: "success",
    id: replyId,
    feedbackId: parentFeedbackId,
    row: targetRow,
    message: "Feedback reply recorded into KHSS_Database (Feedbacks tab) successfully"
  };
}

/**
 * Deletes a primary feedback review (and any associated threaded replies) from the Feedbacks tab.
 */
function deleteFeedbackFromDatabase(data) {
  var id = data ? (data.id || data.feedbackId) : null;
  if (!id) return { status: "error", message: "Missing feedback ID to delete" };

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Feedbacks') || ss.getSheetByName('Feedback');
  if (!sheet) return { status: "error", message: "Feedbacks sheet not found" };

  var dataRange = sheet.getDataRange();
  var values = dataRange.getValues();
  var deletedCount = 0;

  for (var r = values.length - 1; r >= 5; r--) {
    var rowId = String(values[r][0] || "").trim();
    var parentId = String(values[r][3] || "").trim();
    if (rowId === id || parentId === id) {
      sheet.deleteRow(r + 1);
      deletedCount++;
    }
  }

  var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
  var nowStr = (data && data.timestamp) ? data.timestamp : (Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss") + " IST");
  var logSheet = ss.getSheetByName('Daily_Log');
  if (logSheet) {
    logSheet.appendRow([
      "LOG-" + String(Date.now()).slice(-6),
      nowStr,
      "Super Admin / System",
      "Feedback Deletion",
      (sheet ? sheet.getName() : "Feedbacks"),
      "Deleted review " + id + " (" + deletedCount + " row(s) removed including threaded replies).",
      "Verified Deleted"
    ]);
  }

  SpreadsheetApp.flush();
  return { status: "success", id: id, deletedCount: deletedCount, message: "Feedback deleted successfully from KHSS_Database" };
}

/**
 * Deletes an individual threaded reply from the Feedbacks tab.
 */
function deleteFeedbackReplyFromDatabase(data) {
  var replyId = data ? (data.replyId || data.id) : null;
  if (!replyId) return { status: "error", message: "Missing reply ID to delete" };

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Feedbacks') || ss.getSheetByName('Feedback');
  if (!sheet) return { status: "error", message: "Feedbacks sheet not found" };

  var dataRange = sheet.getDataRange();
  var values = dataRange.getValues();
  var deletedCount = 0;

  for (var r = values.length - 1; r >= 5; r--) {
    var rowId = String(values[r][0] || "").trim();
    if (rowId === replyId) {
      sheet.deleteRow(r + 1);
      deletedCount++;
    }
  }

  SpreadsheetApp.flush();
  return { status: "success", replyId: replyId, deletedCount: deletedCount, message: "Thread reply deleted successfully from KHSS_Database" };
}

/**
 * Updates the helpful upvote count for a feedback or reply in the Feedbacks tab.
 */
function upvoteFeedbackInDatabase(data) {
  var id = data ? (data.id || data.feedbackId || data.replyId) : null;
  if (!id) return { status: "error", message: "Missing feedback ID to upvote" };
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Feedbacks') || ss.getSheetByName('Feedback');
  if (!sheet) return { status: "error", message: "Feedbacks sheet not found" };

  var dataRange = sheet.getDataRange();
  var values = dataRange.getValues();
  for (var r = 5; r < values.length; r++) {
    if (values[r][0] && String(values[r][0]).trim() === String(id).trim()) {
      var currentUpvotes = parseInt(values[r][11], 10) || 0;
      var newUpvotes = (data.upvotes !== undefined && data.upvotes !== null) ? parseInt(data.upvotes, 10) : (currentUpvotes + 1);
      sheet.getRange(r + 1, 12).setValue(newUpvotes);
      SpreadsheetApp.flush();
      return { status: "success", id: id, upvotes: newUpvotes, message: "Upvote synchronized in KHSS_Database" };
    }
  }
  return { status: "error", message: "Feedback ID not found: " + id };
}


/**
 * =========================================================================
 * ZERO EXTRA COST COMMUNITY MEDIA & STORAGE SUITE (GOOGLE DRIVE + APPS SCRIPT)
 * Target Drive Path: My Drive > VIRA > Apps > Databases > Alumni > KHSS > Media
 * =========================================================================
 */

function getProjectTargetMediaFolder(projectCode) {
  var pathSegments = ["VIRA", "Apps", "Databases", "Alumni", projectCode, "Media"];
  var currentFolder = DriveApp.getRootFolder();
  var found = true;
  for (var i = 0; i < pathSegments.length; i++) {
    var seg = pathSegments[i];
    var subFolders = currentFolder.getFoldersByName(seg);
    if (subFolders.hasNext()) {
      currentFolder = subFolders.next();
    } else {
      found = false;
      break;
    }
  }
  if (found) {
    try { currentFolder.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) {}
    return currentFolder;
  }
  
  // Fallback: Check direct parent folder by projectCode, then its "Media" child
  var pFolders = DriveApp.getFoldersByName(projectCode);
  while (pFolders.hasNext()) {
    var pf = pFolders.next();
    var mediaSubs = pf.getFoldersByName("Media");
    if (mediaSubs.hasNext()) {
      var mf = mediaSubs.next();
      try { mf.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) {}
      return mf;
    }
  }

  // Create path if not existing: My Drive > VIRA > Apps > Databases > Alumni > [projectCode] > Media
  var cur = DriveApp.getRootFolder();
  for (var j = 0; j < pathSegments.length; j++) {
    var name = pathSegments[j];
    var subs = cur.getFoldersByName(name);
    if (subs.hasNext()) {
      cur = subs.next();
    } else {
      cur = cur.createFolder(name);
    }
  }
  try { cur.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) {}
  return cur;
}

function uploadCommunityFileToDrive(data) {
  if (!data || (!data.base64Data && !data.dataUrl)) {
    return { status: "error", message: "Missing base64Data in upload request" };
  }

  try {
    var rawBase64 = data.base64Data || data.dataUrl;
    var contentType = data.mimeType || "application/octet-stream";

    // Strip Data URL scheme prefix if present
    if (rawBase64.indexOf(";base64,") !== -1) {
      var parts = rawBase64.split(";base64,");
      contentType = parts[0].replace("data:", "");
      rawBase64 = parts[1];
    } else if (rawBase64.indexOf(",") !== -1) {
      rawBase64 = rawBase64.split(",")[1];
    }

    var decodedBytes = Utilities.base64Decode(rawBase64);
    var originalFileName = data.fileName || ("media_" + Date.now());
    var blob = Utilities.newBlob(decodedBytes, contentType, originalFileName);

    // Locate target folder in Google Drive: My Drive > VIRA > Apps > Databases > Alumni > KHSS > Media
    var vaultFolder = getProjectTargetMediaFolder("KHSS");

    // Create the permanent public file
    var driveFile = vaultFolder.createFile(blob);
    driveFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

    var fileId = driveFile.getId();
    var driveViewUrl = driveFile.getUrl();
    var downloadUrl = "https://drive.google.com/uc?export=download&id=" + fileId;
    var directImageUrl = (contentType.indexOf("image/") !== -1)
      ? "https://lh3.googleusercontent.com/d/" + fileId
      : downloadUrl;

    var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
    var nowStr = Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss") + " IST";
    var fileSize = driveFile.getSize();
    var fileSizeFormatted = (fileSize >= 1048576)
      ? (fileSize / 1048576).toFixed(2) + " MB"
      : (fileSize >= 1024)
        ? (fileSize / 1024).toFixed(1) + " KB"
        : fileSize + " B";

    // Record file entry in Google Sheets 'Community_Files' tab
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var filesSheet = setupCommunityFilesTab(ss);
    recordFileToCommunityFilesTab(filesSheet, {
      fileId: fileId,
      timestamp: nowStr,
      fileName: originalFileName,
      mimeType: contentType,
      fileSize: fileSizeFormatted,
      fileBytes: fileSize,
      uploaderName: data.uploaderName || "Community Member",
      discussionId: data.discussionId || data.category || "Community Discussion",
      directUrl: directImageUrl,
      driveViewUrl: driveViewUrl
    });

    return {
      status: "success",
      fileId: fileId,
      fileUrl: directImageUrl,
      directImageUrl: directImageUrl,
      downloadUrl: downloadUrl,
      driveViewUrl: driveViewUrl,
      fileName: originalFileName,
      fileSize: fileSizeFormatted,
      timestamp: nowStr,
      message: "File successfully hosted on Google Drive (Zero Extra Cost)"
    };
  } catch (err) {
    return {
      status: "error",
      message: "Drive upload failed: " + err.toString()
    };
  }
}

/**
 * Initializes and formats the 'Community_Files' tab in Google Sheets.
 */
function setupCommunityFilesTab(ss) {
  var sheet = ss.getSheetByName('Community_Files');
  if (!sheet) {
    sheet = ss.insertSheet('Community_Files');

    // Title Banners
    sheet.getRange('A1:J1').merge();
    sheet.getRange('A1').setValue('KHSS COMMUNITY MEDIA STORAGE VAULT • FILE REGISTRY')
      .setFontFamily('Calibri').setFontSize(13).setFontWeight('bold')
      .setFontColor('#FFFFFF').setBackground('#1e3a8a')
      .setHorizontalAlignment('center').setVerticalAlignment('middle');
    sheet.setRowHeight(1, 32);

    sheet.getRange('A2:J2').merge();
    sheet.getRange('A2').setValue('Permanent Google Drive Hosted Media Registry | Photos, Documents, PDFs, and Audio Recordings')
      .setFontFamily('Calibri').setFontSize(10).setFontWeight('bold')
      .setFontColor('#111827').setBackground('#fef08a')
      .setHorizontalAlignment('center').setVerticalAlignment('middle');
    sheet.setRowHeight(2, 22);

    // Headers (Row 4)
    var headers = [
      'File ID', 'Uploaded Timestamp (IST)', 'File Name', 'MIME Type',
      'Formatted Size', 'Size in Bytes', 'Uploader Name', 'Discussion / Context ID',
      'Permanent Direct URL', 'Drive View URL'
    ];
    sheet.getRange(4, 1, 1, headers.length).setValues([headers])
      .setFontFamily('Calibri').setFontSize(10.5).setFontWeight('bold')
      .setFontColor('#FFFFFF').setBackground('#1f2937')
      .setHorizontalAlignment('center').setVerticalAlignment('middle');
    sheet.setRowHeight(4, 26);

    sheet.autoResizeColumns(1, headers.length);
  }
  return sheet;
}

/**
 * Appends a file log entry into 'Community_Files' sheet.
 */
function recordFileToCommunityFilesTab(sheet, fileRecord) {
  if (!sheet) return;
  var row = [
    fileRecord.fileId,
    fileRecord.timestamp,
    fileRecord.fileName,
    fileRecord.mimeType,
    fileRecord.fileSize,
    fileRecord.fileBytes,
    fileRecord.uploaderName,
    fileRecord.discussionId || fileRecord.category,
    fileRecord.directUrl,
    fileRecord.driveViewUrl
  ];
  sheet.appendRow(row);
  var lastRow = sheet.getLastRow();
  sheet.getRange(lastRow, 1, 1, row.length)
    .setFontFamily('Calibri').setFontSize(9.5)
    .setVerticalAlignment('middle');
  sheet.setRowHeight(lastRow, 22);
}

/**
 * Returns a list of all community files from 'Community_Files' tab.
 */
function getCommunityFilesList() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Community_Files');
  if (!sheet || sheet.getLastRow() <= 4) {
    return { status: "success", files: [], totalCount: 0 };
  }

  var data = sheet.getRange(5, 1, sheet.getLastRow() - 4, 10).getValues();
  var files = [];
  for (var i = 0; i < data.length; i++) {
    var r = data[i];
    if (!r[0]) continue;
    files.push({
      fileId: String(r[0]),
      timestamp: String(r[1]),
      fileName: String(r[2]),
      mimeType: String(r[3]),
      fileSize: String(r[4]),
      fileBytes: parseInt(r[5], 10) || 0,
      uploaderName: String(r[6]),
      discussionId: String(r[7]),
      directUrl: String(r[8]),
      driveViewUrl: String(r[9])
    });
  }
  return { status: "success", files: files, totalCount: files.length };
}

/**
 * Purges community media files according to filter criteria (Super Admin action).
 * Filters: 'voice_notes', 'old_90', 'docs_large', 'all'
 */
function purgeCommunityMediaFiles(data) {
  var filter = (data && data.filter) ? data.filter : "all";
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Community_Files');
  if (!sheet || sheet.getLastRow() <= 4) {
    return { status: "success", purgedCount: 0, message: "No community files found to purge." };
  }

  var lastRow = sheet.getLastRow();
  var range = sheet.getRange(5, 1, lastRow - 4, 10);
  var values = range.getValues();
  var purgedCount = 0;
  var rowsToKeep = [];
  var ninetyDaysAgoMs = Date.now() - (90 * 24 * 60 * 60 * 1000);

  for (var i = 0; i < values.length; i++) {
    var r = values[i];
    var fileId = String(r[0] || "");
    var timestampStr = String(r[1] || "");
    var mimeType = String(r[3] || "");
    var fileBytes = parseInt(r[5], 10) || 0;

    var shouldPurge = false;

    if (filter === "all") {
      shouldPurge = true;
    } else if (filter === "voice_notes") {
      if (mimeType.indexOf("audio") !== -1) shouldPurge = true;
    } else if (filter === "old_90") {
      var dateVal = new Date(timestampStr).getTime();
      if (!isNaN(dateVal) && dateVal < ninetyDaysAgoMs) shouldPurge = true;
    } else if (filter === "docs_large") {
      if (fileBytes > 10 * 1024 * 1024) shouldPurge = true;
    }

    if (shouldPurge) {
      if (fileId) {
        try {
          var f = DriveApp.getFileById(fileId);
          f.setTrashed(true);
        } catch (trashErr) {}
      }
      purgedCount++;
    } else {
      rowsToKeep.push(r);
    }
  }

  // Clear existing records and rewrite surviving rows
  if (lastRow > 4) {
    sheet.getRange(5, 1, lastRow - 4, 10).clearContent();
  }
  if (rowsToKeep.length > 0) {
    sheet.getRange(5, 1, rowsToKeep.length, 10).setValues(rowsToKeep);
  }

  // Record audit log
  var logSheet = ss.getSheetByName('Daily_Log');
  if (logSheet) {
    var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
    var nowStr = Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss") + " IST";
    logSheet.appendRow([
      "LOG-" + String(Date.now()).slice(-6),
      nowStr,
      "Super Admin",
      "Media Storage Maintenance",
      "Community_Files",
      "Purged " + purgedCount + " media files using filter: '" + filter + "'. Recovered cloud storage.",
      "Verified Executed"
    ]);
  }

  SpreadsheetApp.flush();
  return {
    status: "success",
    purgedCount: purgedCount,
    remainingCount: rowsToKeep.length,
    message: "Purged " + purgedCount + " media files successfully from Google Drive."
  };
}

/**
 * Returns overall storage health and file counts for Super Admin settings card.
 */
function getStorageStatistics() {
  var filesResult = getCommunityFilesList();
  var files = filesResult.files || [];

  var totalBytes = 0;
  var photoCount = 0;
  var docCount = 0;
  var audioCount = 0;

  for (var i = 0; i < files.length; i++) {
    var f = files[i];
    var bytes = f.fileBytes || 0;
    totalBytes += bytes;

    var mime = (f.mimeType || "").toLowerCase();
    if (mime.indexOf("image") !== -1) {
      photoCount++;
    } else if (mime.indexOf("audio") !== -1) {
      audioCount++;
    } else {
      docCount++;
    }
  }

  var folderName = "KHSS_Community_Media_Vault";
  var folders = DriveApp.getFoldersByName(folderName);
  var folderUrl = folders.hasNext() ? folders.next().getUrl() : "";

  return {
    status: "success",
    totalFiles: files.length,
    photoCount: photoCount,
    docCount: docCount,
    audioCount: audioCount,
    totalBytes: totalBytes,
    folderUrl: folderUrl
  };
}

function setupJobOpportunitiesTab() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Job_Opportunities');
  if (!sheet) {
    sheet = ss.insertSheet('Job_Opportunities');
  }
  if (sheet.getLastRow() >= 5) return sheet;

  sheet.getRange('A1:R1').merge();
  sheet.getRange('A1').setValue('ALUMNI JOBS, WALK-INS & CAREER OPPORTUNITIES (WITH BENEFITED COMMENTS)')
    .setFontFamily('Calibri').setFontSize(13).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#1e293b')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(1, 34);

  sheet.getRange('A2:R2').merge();
  sheet.getRange('A2').setValue('All Alumni-Uploaded Flyers, Walk-In Notices, Referrals & Benefited Outcome Comments Synced Live')
    .setFontFamily('Calibri').setFontSize(10).setFontWeight('bold')
    .setFontColor('#0f172a').setBackground('#e0e7ff')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.setRowHeight(2, 24);

  var headers = [
    'Entry ID', 'Timestamp (IST)', 'Entry Type', 'Parent Job ID',
    'Author Name', 'Author Batch', 'Job Title', 'Category / Outcome',
    'Company', 'Location', 'Description / Comment', 'Experience',
    'Qualification', 'Contact', 'Flyer Images JSON', 'Apply URL',
    'Event / Walk-In Date', 'Benefited Count'
  ];
  sheet.getRange(5, 1, 1, headers.length).setValues([headers])
    .setFontFamily('Calibri').setFontSize(10.5).setFontWeight('bold')
    .setFontColor('#FFFFFF').setBackground('#0f172a')
    .setHorizontalAlignment('center').setVerticalAlignment('middle').setWrap(true);
  sheet.setRowHeight(5, 28);
  sheet.setFrozenRows(5);
  return sheet;
}

function handleJobAction(action, data) {
  if (!data) return { status: "error", message: "Missing job payload" };
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Job_Opportunities') || setupJobOpportunitiesTab();
  var timeZone = Session.getScriptTimeZone() || "GMT+5:30";
  var nowStr = data.timestamp || (Utilities.formatDate(new Date(), timeZone, "yyyy-MM-dd HH:mm:ss") + " IST");

  if (action === "recordJob") {
    var jobId = data.id || ("JOB-" + String(Date.now()).slice(-6));
    var imgs = Array.isArray(data.images) ? JSON.stringify(data.images) : (data.imageUrl || "");
    sheet.appendRow([
      jobId, nowStr, "Job Opening", "",
      data.postedBy || "Alumnus", data.postedBatch || "",
      data.title || "", data.category || "full-time",
      data.company || "", data.location || "",
      data.description || "", data.experience || "",
      data.qualification || "", data.contact || "",
      imgs, data.applyUrl || "",
      data.eventDate || "", parseInt(data.benefitedCount, 10) || 1
    ]);
    return { status: "success", jobId: jobId, message: "Job opening saved to Job_Opportunities" };
  }

  if (action === "recordJobComment") {
    var cId = data.id || ("JCOM-" + String(Date.now()).slice(-6));
    sheet.appendRow([
      cId, nowStr, "Benefited Comment", data.jobId || "",
      data.authorName || "Alumni Member", data.authorBatch || "",
      "", data.outcome || "benefited",
      "", "", data.comment || "", "", "", "", "", "", "", 0
    ]);
    return { status: "success", commentId: cId, message: "Job comment saved to Job_Opportunities" };
  }

  if (action === "upvoteJob") {
    var targetId = data.id;
    var vals = sheet.getDataRange().getValues();
    for (var r = 5; r < vals.length; r++) {
      if (String(vals[r][0]).trim() === String(targetId).trim()) {
        var cur = parseInt(vals[r][17], 10) || 0;
        var nextVal = data.benefitedCount ? Math.max(cur, parseInt(data.benefitedCount, 10)) : (cur + 1);
        sheet.getRange(r + 1, 18).setValue(nextVal);
        return { status: "success", jobId: targetId, benefitedCount: nextVal };
      }
    }
    return { status: "not_found", jobId: targetId };
  }

  if (action === "deleteJob" || action === "deleteJobComment") {
    var delId = data.id;
    var values = sheet.getDataRange().getValues();
    for (var i = values.length - 1; i >= 5; i--) {
      if (String(values[i][0]).trim() === String(delId).trim() || (action === "deleteJob" && String(values[i][3]).trim() === String(delId).trim())) {
        sheet.deleteRow(i + 1);
      }
    }
    return { status: "success", deletedId: delId };
  }

  return { status: "error", message: "Unsupported job action" };
}