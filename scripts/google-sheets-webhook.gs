/**
 * Google Apps Script — paste into the target spreadsheet:
 * Extensions → Apps Script
 *
 * Sheet ID: 1ieTAkv3eyF4HzNv92ZqNe8h6TKBXUcvREby1ZcZDWHs
 *
 * Deploy: Deploy → New deployment → Web app
 *   Execute as: Me
 *   Who has access: Anyone
 * Copy the Web App URL into .env as GOOGLE_SHEETS_WEBHOOK_URL
 */

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.openById("1ieTAkv3eyF4HzNv92ZqNe8h6TKBXUcvREby1ZcZDWHs");
    const sheet = ss.getSheets()[0];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Timestamp",
        "Name",
        "Phone",
        "Result",
        "Group",
        "Board",
        "School",
        "Courses",
        "Facebook Post",
      ]);
    }

    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.name || "",
      data.phone || "",
      data.result || "",
      data.group || "",
      data.board || "",
      data.school || "",
      data.courses || "",
      data.post || "",
    ]);

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
      ContentService.MimeType.JSON,
    );
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) }),
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput("KS Registration webhook is live");
}
