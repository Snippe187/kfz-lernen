// Schreibt die Änderungen aus version.json als Text für das GitHub-Release.
const v = require('../version.json');
console.log('Version ' + v.version + ' (' + v.datum + ')\n\n' + v.neu.map(x => '- ' + x).join('\n') + '\n\nDie Datei KFZ-Lernen.html lässt sich direkt öffnen, auch auf dem Handy.');
