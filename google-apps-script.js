/**
 * Google Apps Script — Direct Contact Form to Google Sheets (Zero Database Needed)
 *
 * Setup (2 Minutes):
 * 1. Open Google Sheets and create a new sheet (e.g. "DesignAngle Inquiries").
 * 2. Row 1 Headers: Timestamp | Name | Email | Company | Service | Budget | Contact Method | Description
 * 3. Go to Extensions -> Apps Script, delete existing code, and paste this script.
 * 4. Click Deploy -> New deployment -> Select type: "Web app".
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 * 5. Copy the Web App URL and put it in `.env` (and Vercel Env Vars) as:
 *    VITE_GOOGLE_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/.../exec
 */
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.name || '',
      data.email || '',
      data.company || '',
      data.service || '',
      data.budget || '',
      data.contactMethod || '',
      data.description || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
