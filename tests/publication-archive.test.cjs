const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'js/yayinlar'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const archiveScript = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(match => match[1]).find(script => script.includes('function parsePublicationSource('));

async function renderArchive(text) {
  const archive = { innerHTML: '', querySelectorAll: () => [] };
  vm.runInNewContext(archiveScript, {
    document: { getElementById: () => archive },
    window: { paginateList() {} },
    fetch: async () => ({ ok: true, text: async () => text }),
  });
  await new Promise(resolve => setImmediate(resolve));
  return archive.innerHTML;
}

test('current book archive has all 98 source records with contiguous source numbering', async () => {
  const books = source.slice(source.indexOf('C.K. KİTAPLAR VE BÖLÜMLERİ'));
  const numbers = [...books.matchAll(/^C\.?K\.(\d+)\./gm)].map(match => Number(match[1]));
  assert.deepEqual(numbers, Array.from({ length: 98 }, (_, i) => i + 1));
  assert(!books.includes('Besin Kimyası Analizleri'));
  assert(books.includes('C.K.26. C.Yılmaz, S.Ötleş. Sağlıklı Beslenme ve Zeytinyağı.'));
  assert(books.includes('C.K.97. S.Ötleş, Y.B.Saygı (Editörler). Geçmişten Geleceğe'));
  assert(books.includes('C.K.98. C.Karagözlü, E.Akçiçek, S.Ötleş (Editörler). Yoğurt:'));
  const rendered = await renderArchive(books);
  const codes = [...rendered.matchAll(/<span class="code">C\.?K\.(\d+)\.<\/span>/g)].map(match => Number(match[1]));
  assert.deepEqual(codes, numbers);
  assert.equal((rendered.match(/class="publication-item"/g) || []).length, 98);
});

test('both CK and C.K records render separately and publication text stays escaped', async () => {
  const rendered = await renderArchive('C.K. KİTAPLAR VE BÖLÜMLERİ\nC.K.18. First\nCK.19. <img src=x onerror=alert(1)>\nC.K.20. Last');
  assert.equal((rendered.match(/class="publication-item"/g) || []).length, 3);
  assert(rendered.includes('<span class="code">CK.19.</span> &lt;img'));
  assert(!rendered.includes('<img'));
});
