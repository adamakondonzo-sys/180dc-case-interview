// Comptage anonyme du site Case Interview (180DC).
// À coller dans Extensions > Apps Script de la Google Sheet, puis à déployer en « Application Web ».
// Chaque événement envoyé par le site ajoute une ligne dans l'onglet « Evenements ».

const SHEET_NAME = 'Evenements';
const EVENTS = ['visite', 'quiz_debut', 'quiz_fin', 'clic_formulaire'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(SHEET_NAME);
    if (!sh) {
      sh = ss.insertSheet(SHEET_NAME);
      sh.appendRow(['Date', 'Visiteur', 'Événement', 'Score']);
    }
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (EVENTS.indexOf(d.e) < 0) return ContentService.createTextOutput('ignored');
    const id = String(d.id || '').replace(/[^a-z0-9]/gi, '').slice(0, 12);
    const score = d.e === 'quiz_fin' && Number.isInteger(d.s) && d.s >= 0 && d.s <= 5 ? d.s : '';
    sh.appendRow([new Date(), id, d.e, score]);
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}
