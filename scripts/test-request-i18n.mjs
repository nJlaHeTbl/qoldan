// Notifications and the request window speak the interface language (RU/KK/EN), not Russian only.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

// lib files import each other through the '@/' alias, so load them the way the other tests do: transpile + require map.
const loaded = new Map();
function load(path) {
  if (loaded.has(path)) return loaded.get(path);
  const exports = {};
  loaded.set(path, exports);
  const code = ts.transpileModule(fs.readFileSync(path, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  const require = (name) => {
    if (name.startsWith('@/')) return load(name.slice(2) + '.ts');
    throw new Error('unexpected import ' + name);
  };
  vm.runInThisContext(`(function (exports, require) {${code}
})`)(exports, require);
  return exports;
}
const { activityCopy } = load('lib/activity-copy.ts');
const { requestFlowCopy } = load('lib/request-flow-copy.ts');

const cyrillic = /[А-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі]/;
const sample = (value) => (typeof value === 'function' ? value(2, '«x»') : value);

for (const [name, build] of [['activityCopy', activityCopy], ['requestFlowCopy', requestFlowCopy]]) {
  const ru = build('ru'), kk = build('kk'), en = build('en');
  assert.deepEqual(Object.keys(kk).sort(), Object.keys(ru).sort(), `${name}: KK has every RU text`);
  assert.deepEqual(Object.keys(en).sort(), Object.keys(ru).sort(), `${name}: EN has every RU text`);
  for (const key of Object.keys(ru)) {
    if (key === 'tenge') continue;
    const text = String(sample(en[key]));
    assert.ok(text.trim() && !cyrillic.test(text), `${name}.en.${key} is English: ${text}`);
    assert.notEqual(String(sample(kk[key])), String(sample(ru[key])), `${name}.kk.${key} is translated`);
  }
}

const ac = activityCopy('en');
assert.equal(ac.newMatches(1), '1 new offer');
assert.equal(activityCopy('ru').newMatches(3), '3 новых предложения');
assert.equal(activityCopy('ru').newMatches(5), '5 новых предложений');
assert.match(ac.tenge(45000), /^45,000 ₸$/);
assert.equal(requestFlowCopy('ru').verifiedJobs(1), '1 проверенная работа');
assert.equal(requestFlowCopy('ru').verifiedJobs(5), '5 проверенных работ');
assert.equal(requestFlowCopy('en').verifiedJobs(2), '2 verified jobs');

// The Russian literals must not come back into the places that now use the copy.
const bootstrap = fs.readFileSync('app/api/bootstrap/route.ts', 'utf8');
for (const phrase of ['Вас выбрали исполнителем', 'Новый отклик от', 'Сообщение от', 'Цена снизилась', 'Вашу ставку перебили', 'Апелляция', 'Бронирование', 'новых предложений']) {
  assert.ok(!bootstrap.includes(phrase), `bootstrap notification is hard-coded in Russian: ${phrase}`);
}
assert.ok(bootstrap.includes('activityCopy(langFromRequest(request))'), 'bootstrap picks the language from the request');

const client = fs.readFileSync('app/qoldan-client.tsx', 'utf8');
for (const phrase of ["'ВАС ВЫБРАЛИ ИСПОЛНИТЕЛЕМ'", "'Новый исполнитель'", "'Готов обсудить детали заказа'", "'Выбрать исполнителя'", 'Профиль исполнителя', 'проверенных ${', '<h2>Что нового</h2>', 'Открыть сообщения', '<b>Пока тихо</b>']) {
  assert.ok(!client.includes(phrase), `request window text is hard-coded in Russian: ${phrase}`);
}
assert.ok(client.includes('addEventListener(LANG_CHANGE_EVENT, reloadOnLanguage)'), 'notifications reload after a language switch');

const auth = fs.readFileSync('lib/server/auth.ts', 'utf8');
assert.ok(!auth.includes("'Пользователь Qoldan', now"), 'new accounts no longer all share one name');

console.log('request i18n test passed');
