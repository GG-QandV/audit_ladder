// Requires js-tiktoken@1.0.21. Reads only the public instruction files.
const { readFileSync } = require('node:fs');
const { resolve, dirname } = require('node:path');
const { createHash } = require('node:crypto');
const { getEncoding } = require('js-tiktoken');

const root = resolve(__dirname, '..');
const filenames = ['audit-ladder.md', 'audit-ladder-lite.md', 'ladder-setup.md'];
const encoding = getEncoding('o200k_base');
const packagePath = resolve(dirname(require.resolve('js-tiktoken')), '../package.json');
const packageVersion = JSON.parse(readFileSync(packagePath, 'utf8')).version;
const files = filenames.map((filename) => {
  const data = readFileSync(resolve(root, filename));
  return {
    file: filename,
    bytes: data.length,
    kb: Number((data.length / 1000).toFixed(3)),
    tokens: encoding.encode(data.toString('utf8')).length,
    sha256: createHash('sha256').update(data).digest('hex'),
  };
});

console.log(JSON.stringify({
  encoding: 'o200k_base',
  implementation: `js-tiktoken@${packageVersion}`,
  bytes_per_kb: 1000,
  files,
}, null, 2));
