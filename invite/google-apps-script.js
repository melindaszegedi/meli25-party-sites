// ============================================================
// PASTE THIS INTO GOOGLE APPS SCRIPT (see README step 1)
// It receives RSVPs from the website and adds them as rows
// in your Google Sheet.
// ============================================================
function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Timestamp', 'Name', 'Email', 'Personality', 'Answer']);
  }
  sheet.appendRow([new Date(), d.name || '', d.email || '', d.personality || '', d.answer || '']);
  return ContentService.createTextOutput('ok');
}
