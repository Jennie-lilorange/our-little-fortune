/**
 * Our Little Fortune ♡ — bộ nhận dữ liệu cho Google Sheet.
 * Dán toàn bộ file này vào Apps Script của Sheet (Tiện ích mở rộng > Apps Script).
 * Mật khẩu KHÔNG nằm trong code: đặt trong Project Settings > Script properties, tên TOKEN.
 */
const SHEET_NAME = 'data';
const HEADER = ['col', 'id', 'ts', 'deleted', 'json'];

function doGet() {
  return out_({ ok: true, hello: 'Our Little Fortune' });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const req = JSON.parse(e.postData.contents);
    const token = PropertiesService.getScriptProperties().getProperty('TOKEN');
    if (!token || req.token !== token) return out_({ ok: false, error: 'Sai mật khẩu' });
    if (req.action === 'ping') return out_({ ok: true });
    if (req.action !== 'sync') return out_({ ok: false, error: 'Không rõ yêu cầu' });

    const sh = sheet_();
    const last = sh.getLastRow();
    const rows = last > 1 ? sh.getRange(2, 1, last - 1, 5).getValues() : [];
    const index = {};
    rows.forEach((r, i) => { index[r[0] + '/' + r[1]] = i; });

    (req.changes || []).forEach(c => {
      const key = c.col + '/' + c.id;
      const row = [c.col, c.id, c.ts, c.deleted ? 1 : 0, c.deleted ? '' : JSON.stringify(c.data)];
      if (key in index) {
        if (Number(c.ts) >= Number(rows[index[key]][2])) rows[index[key]] = row;
      } else {
        index[key] = rows.length;
        rows.push(row);
      }
    });

    if (rows.length) {
      sh.getRange(2, 1, rows.length, 5).setValues(rows);
    }
    return out_({
      ok: true,
      rows: rows.map(r => ({ col: r[0], id: r[1], ts: Number(r[2]), deleted: Number(r[3]) === 1, json: r[4] }))
    });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function sheet_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.getRange(1, 1, 1, HEADER.length).setValues([HEADER]);
    sh.setFrozenRows(1);
  }
  return sh;
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
