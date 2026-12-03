// Trägt Größe und SHA-256 von index.html in version.json ein. Vor dem Hochladen ausführen (nach der letzten Änderung an index.html).
// Die App prüft damit beim Update, ob die geladene Datei vollständig ist.
const fs = require('fs'), crypto = require('crypto');
const h = fs.readFileSync('index.html', 'utf8').replace(/\r\n/g, '\n');
const v = JSON.parse(fs.readFileSync('version.json', 'utf8'));
v.size = Buffer.byteLength(h, 'utf8');
v.sha256 = crypto.createHash('sha256').update(h, 'utf8').digest('hex');
fs.writeFileSync('version.json', JSON.stringify(v, null, 2) + '\n');
console.log('Gestempelt:', v.size, 'Bytes', v.sha256.slice(0, 12) + '…');
