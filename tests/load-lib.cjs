const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');

const cache = new Map();
function load(name) {
  const filename = path.resolve(__dirname, '../src/lib', name + '.ts');
  if (cache.has(filename)) return cache.get(filename).exports;
  const runtime = new Module(filename, module);
  cache.set(filename, runtime);
  runtime.require = id => id.startsWith('./') && id.endsWith('.json') ? require(path.resolve(path.dirname(filename), id)) : id.startsWith('./') ? load(path.relative(path.resolve(__dirname, '../src/lib'), path.resolve(path.dirname(filename), id))) : require(id);
  runtime._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true}}).outputText, filename);
  return runtime.exports;
}
module.exports = load;
