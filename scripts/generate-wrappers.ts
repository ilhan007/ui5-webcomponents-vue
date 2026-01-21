import { writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';
import {toPascalCase, parseCustomElements } from '../lib/utils.js';
import { generateWrapper } from '../lib/generateWrapper.js';


// Main execution
async function main() {
  const packages = [
    '@ui5/webcomponents',
    '@ui5/webcomponents-fiori',
  ];

  const outputDir = join(process.cwd(), 'dist', 'components');
  mkdirSync(outputDir, { recursive: true });

  for (const pkg of packages) {
    console.log(`Processing ${pkg}...`);
    const components = parseCustomElements(pkg);
    
    for (const component of components) {
      const componentName = toPascalCase(component.tagName);
      const filePath = join(outputDir, `${componentName}.vue`);
      const content = generateWrapper(pkg, component);
      
      writeFileSync(filePath, content, 'utf-8');
      console.log(`✓ Generated ${componentName}.vue`);
    }
  }
}

main().catch(console.error)