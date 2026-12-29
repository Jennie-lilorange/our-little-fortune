/**
 * Our Little: cầu nối giữa app và Google Sheet.
 * Dán file này vào Apps Script GẮN VỚI SHEET (Tiện ích mở rộng > Apps Script).
 * Mật khẩu đặt trong Thuộc tính tập lệnh (Script properties), tên TOKEN. Không ghi mật khẩu vào file này.
 */
var CHUNK = 40000;

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function backupSheet_() {
  var ss = SpreadsheetApp.getActive();
  var sh = ss.getSheetByName('Sao lưu');
  if (!sh) { sh = ss.insertSheet('Sao lưu'); sh.hideSheet(); }
  return sh;
}

function readAt_(sh) {
  var v = sh.getRange('B1').getValue();
  return Number(v) || 0;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var b = JSON.parse(e.postData.contents);
    var tok = PropertiesService.getScriptProperties().getProperty('TOKEN');
    if (!tok || b.token !== tok) return out_({ ok: false, error: 'token' });
    var sh = backupSheet_();
    var at = readAt_(sh);

    if (b.action === 'get') {
      var n = sh.getLastRow(), json = '';
      if (n > 0 && at > 0) {
        var rows = sh.getRange(1, 1, n, 1).getValues();
        for (var i = 0; i < rows.length; i++) json += rows[i][0];
      }
      return out_({ ok: true, at: at, json: json });
    }

    if (b.action === 'save') {
      if (b.baseAt !== undefined && at > Number(b.baseAt)) {
        var n2 = sh.getLastRow(), cur = '';
        var rows2 = sh.getRange(1, 1, n2, 1).getValues();
        for (var k = 0; k < rows2.length; k++) cur += rows2[k][0];
        return out_({ ok: true, conflict: true, at: at, json: cur });
      }
      var json2 = String(b.json || '');
      var parts = [];
      for (var p = 0; p < json2.length; p += CHUNK) parts.push([json2.substr(p, CHUNK)]);
      sh.clearContents();
      if (parts.length) sh.getRange(1, 1, parts.length, 1).setValues(parts);
      sh.getRange('B1').setValue(Number(b.at) || Date.now());

      var ss = SpreadsheetApp.getActive();
      (b.clears || []).forEach(function (r) { ss.getRange(r).clearContent(); });
      (b.writes || []).forEach(function (w) {
        if (w.values && w.values.length) ss.getRange(w.range).setValues(w.values);
      });
      return out_({ ok: true, at: Number(b.at) || Date.now() });
    }
    return out_({ ok: false, error: 'action' });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

function doGet() {
  return ContentService.createTextOutput('Our Little: đang chạy.');
}
