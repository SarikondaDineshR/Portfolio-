# Google Sheets Contact Form Setup

## Step 1 — Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com) and create a new spreadsheet
2. Name it: **Portfolio Contact Leads**
3. In Row 1, add these headers:
   ```
   A1: Timestamp | B1: Name | C1: Email | D1: Phone | E1: Subject | F1: Message
   ```

## Step 2 — Create the Apps Script

1. In your Google Sheet, click **Extensions → Apps Script**
2. Delete any existing code and paste this:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      data.submittedAt || new Date().toISOString(),
      data.name    || '',
      data.email   || '',
      data.phone   || '',
      data.subject || '',
      data.message || ''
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

// Test function — run this once to verify
function doGet(e) {
  return ContentService
    .createTextOutput('Apps Script is running!')
    .setMimeType(ContentService.MimeType.TEXT);
}
```

3. Click **Save** (name the project anything you like, e.g. "Portfolio Contact")

## Step 3 — Deploy as Web App

1. Click **Deploy → New deployment**
2. Click the gear icon next to "Select type" → choose **Web App**
3. Set:
   - **Description**: Portfolio Contact Form
   - **Execute as**: Me (your Google account)
   - **Who has access**: Anyone
4. Click **Deploy**
5. Authorize the app when prompted
6. **Copy the Web App URL** — it looks like:
   ```
   https://script.google.com/macros/s/AKfycb.../exec
   ```

## Step 4 — Add URL to Angular Code

Open `src/app/components/contact/contact.ts` and replace:

```typescript
private readonly SHEET_URL = 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL';
```

with your actual URL:

```typescript
private readonly SHEET_URL = 'https://script.google.com/macros/s/YOUR_ID/exec';
```

## Done!

Submit the contact form — your Google Sheet will receive a new row instantly.

> **Note**: Google Apps Script CORS restrictions mean the browser may show a network error even when data is saved successfully. This is normal behavior and the Angular code handles this gracefully.
