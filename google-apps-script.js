/**
 * Google Apps Script — Direct Contact Form to Google Sheets + Instant Email Alert
 *
 * Setup / Update Instructions:
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Replace the existing code with this script and click Save.
 * 3. Click Deploy -> Manage deployments -> Click the Edit (pencil) icon.
 * 4. Under "Version", select "New version" -> Click "Deploy".
 * 5. Approve the Google permission prompt when asked (allows sending email to yourself).
 *    (Keeping the same deployment means your Web App URL in .env stays the same!)
 */
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    var timestamp = data.timestamp || new Date().toISOString();
    var name = data.name || 'N/A';
    var email = data.email || 'N/A';
    var company = data.company || 'Not provided';
    var service = data.service || 'Not specified';
    var budget = data.budget || 'Not specified';
    var contactMethod = data.contactMethod || 'Not specified';
    var description = data.description || '';

    // 1. Append row to Google Sheet
    sheet.appendRow([
      timestamp,
      name,
      email,
      company,
      service,
      budget,
      contactMethod,
      description
    ]);

    // 2. Send instant email notification to your Gmail (sheet owner)
    var notifyTo = Session.getEffectiveUser().getEmail(); // Or replace with 'your-email@gmail.com'
    var subject = 'New DesignAngle Inquiry: ' + name + ' (' + service + ')';

    var plainBody =
      'New Project Inquiry Received on DesignAngle\n\n' +
      'Name: ' + name + '\n' +
      'Email: ' + email + '\n' +
      'Company/Site: ' + company + '\n' +
      'Service: ' + service + '\n' +
      'Budget: ' + budget + '\n' +
      'Preferred Contact: ' + contactMethod + '\n\n' +
      'Project Brief:\n' + description + '\n\n' +
      'Submitted at: ' + timestamp;

    var htmlBody =
      '<div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#f7f7f4;border-radius:16px;color:#171923;">' +
        '<h2 style="margin:0 0 12px;color:#5B5CE2;">New Project Inquiry — DesignAngle</h2>' +
        '<p style="margin:0 0 18px;color:#686D78;font-size:13px;">A new client inquiry was saved to your Google Sheet.</p>' +
        '<table style="width:100%;border-collapse:collapse;background:#ffffff;border-radius:12px;overflow:hidden;font-size:14px;">' +
          '<tr><td style="padding:10px 14px;border-bottom:1px solid #e4e5e8;font-weight:bold;width:150px;">Name</td><td style="padding:10px 14px;border-bottom:1px solid #e4e5e8;">' + name + '</td></tr>' +
          '<tr><td style="padding:10px 14px;border-bottom:1px solid #e4e5e8;font-weight:bold;">Work Email</td><td style="padding:10px 14px;border-bottom:1px solid #e4e5e8;"><a href="mailto:' + email + '">' + email + '</a></td></tr>' +
          '<tr><td style="padding:10px 14px;border-bottom:1px solid #e4e5e8;font-weight:bold;">Company / URL</td><td style="padding:10px 14px;border-bottom:1px solid #e4e5e8;">' + company + '</td></tr>' +
          '<tr><td style="padding:10px 14px;border-bottom:1px solid #e4e5e8;font-weight:bold;">Service</td><td style="padding:10px 14px;border-bottom:1px solid #e4e5e8;">' + service + '</td></tr>' +
          '<tr><td style="padding:10px 14px;border-bottom:1px solid #e4e5e8;font-weight:bold;">Budget</td><td style="padding:10px 14px;border-bottom:1px solid #e4e5e8;">' + budget + '</td></tr>' +
          '<tr><td style="padding:10px 14px;border-bottom:1px solid #e4e5e8;font-weight:bold;">Preferred Next</td><td style="padding:10px 14px;border-bottom:1px solid #e4e5e8;">' + contactMethod + '</td></tr>' +
        '</table>' +
        '<div style="margin-top:16px;padding:14px;background:#ffffff;border-left:4px solid #5B5CE2;border-radius:8px;">' +
          '<strong style="display:block;margin-bottom:6px;font-size:13px;">Project Brief:</strong>' +
          '<p style="margin:0;white-space:pre-wrap;font-size:14px;line-height:1.6;">' + description + '</p>' +
        '</div>' +
      '</div>';

    MailApp.sendEmail({
      to: notifyTo,
      replyTo: email !== 'N/A' ? email : notifyTo,
      subject: subject,
      body: plainBody,
      htmlBody: htmlBody
    });

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
