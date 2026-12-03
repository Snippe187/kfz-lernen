// Prüft vor dem Hochladen: Versionsnummern gleich, Hinweistext vorhanden, Skript ohne Syntaxfehler.
const fs = require('fs');
const h = fs.readFileSync('index.html', 'utf8');
const v = JSON.parse(fs.readFileSync('version.json', 'utf8'));
const fehler = [];
const m = h.match(/APP_VERSION='([^']+)'/);
if (!m) fehler.push('APP_VERSION fehlt in index.html');
else if (m[1] !== v.version) fehler.push('index.html hat ' + m[1] + ', version.json hat ' + v.version);
if (v.sha256) { const n = h.split(String.fromCharCode(13, 10)).join(String.fromCharCode(10)); if (require('crypto').createHash('sha256').update(n, 'utf8').digest('hex') !== v.sha256) fehler.push('version.json: Prüfsumme passt nicht zu index.html, bitte node tools/stamp.js ausführen'); }
if (!Array.isArray(v.neu) || !v.neu.length) fehler.push('version.json: "neu" ist leer');
try { [...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].forEach(x => new Function(x[1])); }
catch (e) { fehler.push('Syntaxfehler im Skript: ' + e.message); }
const ref = process.env.GITHUB_REF || '';
if (ref.startsWith('refs/tags/v') && ref.slice(11) !== v.version) fehler.push('Tag ' + ref.slice(10) + ' passt nicht zu Version ' + v.version);
for (const f of ['sw.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png']) if (!fs.existsSync(f)) fehler.push('Datei fehlt: ' + f);
if (fehler.length) { console.error('FEHLER:\n- ' + fehler.join('\n- ')); process.exit(1); }
console.log('OK: Version ' + v.version);
