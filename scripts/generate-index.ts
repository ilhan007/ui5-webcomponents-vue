import { readdirSync, writeFileSync } from 'fs';
import { join } from 'path';

const componentsDir = join(process.cwd(), 'dist', 'components');
const files = readdirSync(componentsDir).filter(f => f.endsWith('.vue'));

const exports = files.map(file => {
  const name = file.replace('.vue', '');
  return `export { default as ${name} } from './components/${name}.vue';`;
}).join('\n');

writeFileSync(join(process.cwd(), 'dist', 'index.ts'), exports);
console.log('✓ Generated dist/index.ts');