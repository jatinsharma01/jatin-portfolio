/**
 * Saves contact-form enquiries from the portfolio into this Google Sheet.
 *
 * Setup (once):
 * 1. Open the sheet → Extensions → Apps Script, paste this file, and save.
 * 2. Project Settings → Script properties → add ENQUIRY_SECRET with the same
 *    value as ENQUIRY_SHEET_SECRET in the site's .env.local.
 * 3. Deploy → New deployment → Web app. Execute as: Me. Who has access: Anyone.
 * 4. Copy the web app URL into ENQUIRY_SHEET_URL in the site's .env.local.
 *
 * The first deploy asks you to allow the script to edit this sheet and send email
 * as you. Each enquiry is also emailed to NOTIFY_EMAIL; replying goes to the visitor.
 *
 * After editing this script, use Deploy → Manage deployments → Edit → New version
 * so the live URL picks up the change.
 */

const SHEET_NAME = "Enquiries";
const NOTIFY_EMAIL = "jatinabvgiet20@gmail.com";
const HEADERS = ["Received", "First name", "Last name", "Email", "Company / project", "Area of interest", "Message"];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const secret = PropertiesService.getScriptProperties().getProperty("ENQUIRY_SECRET");
    if (!secret || data.secret !== secret) return reply({ ok: false, error: "unauthorised" });

    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
      sheet.setFrozenRows(1);
    }

    sheet.appendRow([
      new Date(),
      clean(data.firstName),
      clean(data.lastName),
      clean(data.email),
      clean(data.company),
      clean(data.service),
      clean(data.message),
    ]);
    notify(data, book.getUrl());
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  }
}

// Emails each enquiry. A failed email never loses the enquiry: the row is already saved.
function notify(data, sheetUrl) {
  try {
    const name = [data.firstName, data.lastName].map(text).join(" ").trim();
    const rows = [
      ["Name", name],
      ["Email", text(data.email)],
      ["Company / project", text(data.company) || "—"],
      ["Area of interest", text(data.service)],
    ];
    const html =
      "<p><b>New enquiry from your portfolio</b></p>" +
      "<table cellpadding='6' style='border-collapse:collapse'>" +
      rows.map(([k, v]) => "<tr><td style='color:#666'>" + k + "</td><td>" + escapeHtml(v) + "</td></tr>").join("") +
      "</table>" +
      "<p style='white-space:pre-wrap;border-left:3px solid #17c1fe;padding-left:12px'>" + escapeHtml(text(data.message)) + "</p>" +
      "<p style='color:#666'>Reply to this email to answer " + escapeHtml(name) + " directly. " +
      "<a href='" + sheetUrl + "'>Open the enquiries sheet</a></p>";
    const plain = rows.map(([k, v]) => k + ": " + v).join("\n") + "\n\n" + text(data.message);
    const options = { htmlBody: html, name: "Portfolio enquiries" };
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text(data.email))) options.replyTo = text(data.email);
    MailApp.sendEmail(NOTIFY_EMAIL, "New enquiry: " + text(data.service) + " from " + name, plain, options);
  } catch (err) {
    console.error("Enquiry email failed: " + err);
  }
}

function text(value) {
  return String(value == null ? "" : value).slice(0, 5000);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

// Stops text like "=HYPERLINK(...)" from being run as a spreadsheet formula.
function clean(value) {
  const text = String(value == null ? "" : value).slice(0, 5000);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
