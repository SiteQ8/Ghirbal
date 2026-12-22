// Asks the page's own code what it takes out of a text. Run with: node tests/extract.test.js
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
const assert = require('node:assert');

// the script of the page up to the part that draws, which hands its extraction over here
const page = readFileSync(join(__dirname, '..', 'index.html'), 'utf8');
const code = page.slice(page.indexOf('"use strict";'), page.indexOf('// ---- the page'));
const { extract, defang } = vm.runInNewContext(`(function () { ${code} return { extract, defang }; })()`, { URL });

const get = (key, text) => Array.from(extract(text)[key].values(), (x) => x.value);

test('the names of registry keys can hold spaces', () => {
  assert.deepStrictEqual(get('registry', String.raw`Set HKLM\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Winlogon, then C:\Temp\a`), [String.raw`HKLM\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Winlogon`]);
  assert.deepStrictEqual(get('registry', String.raw`HKCU\Software\Run and HKLM\Software\RunOnce`), [String.raw`HKCU\Software\Run`, String.raw`HKLM\Software\RunOnce`]);
  assert.deepStrictEqual(get('registry', String.raw`from HKLM\Software\Vendor to \\server\share`), [String.raw`HKLM\Software\Vendor`]);
});

test('0x and forty digits is a wallet and no SHA-1', () => {
  assert.deepStrictEqual(get('sha1', 'pay to 0x52908400098527886E0F7030069857D2E4169EE7'), []);
  assert.deepStrictEqual(get('sha1', 'SHA1:3395856ce81f2b7382dee72602f798b642f14140'), ['3395856ce81f2b7382dee72602f798b642f14140']);
});

test('a name with a borrowed letter is kept whole', () => {
  assert.deepStrictEqual(get('domain', 'login.p\u0430rcel.example'), ['login.xn--prcel-4ve.example']);
  assert.deepStrictEqual(get('domain', 'see \u0648evil.example, and -bad.example'), ['evil.example', 'bad.example']);
});

test('file names are no domains', () => {
  assert.deepStrictEqual(get('domain', 'invoice_2212.hta report.pdf node.js www.office.example'), ['www.office.example']);
});

test('defanged text is read, and written', () => {
  const text = 'hxxps://pay[.]parcel[.]example/q from 203.0.113[.]66 by notice[at]parcel[.]example';
  assert.deepStrictEqual(get('url', text), ['https://pay.parcel.example/q']);
  assert.deepStrictEqual(get('ip', text), ['203.0.113.66']);
  assert.deepStrictEqual(get('email', text), ['notice@parcel.example']);
  assert.strictEqual(defang('https://pay.parcel.example/q', 'url'), 'hxxps://pay[.]parcel[.]example/q');
});

test('addresses that are not on the internet are marked', () => {
  const tags = Array.from(extract('10.14.2.7 203.0.113.66 169.254.1.1 100.64.0.9').ip.values(), (x) => x.tags.join());
  assert.deepStrictEqual(tags, ['private', '', 'link-local', 'cgnat']);
});
