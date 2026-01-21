import { readFileSync } from 'fs';
import { join } from 'path';

export interface ComponentMetadata {
  tagName: string;
  className: string;
  properties: Array<{
    name: string;
    type: string;
    defaultValue?: string;
  }>;
  events: Array<{
    name: string;
    type: string;
  }>;
  slots: Array<{
    name: string;
    description?: string;
  }>;
}

export function parseCustomElements(packageName: string): ComponentMetadata[] {
  const customElementsPath = join(
    'node_modules',
    packageName,
    'dist',
    'custom-elements-internal.json'
  );
  
  const data = JSON.parse(readFileSync(customElementsPath, 'utf-8'));
  console.log('📦 Parsing package:', packageName);

  return data.modules.flatMap((module: any) => 
    module.declarations
      .filter((decl: any) => decl.customElement && decl.tagName)
      .map((decl: any) => {
        console.log('✓ Found:', decl.tagName, '→', decl.name);
        return {
          tagName: decl.tagName,
          className: decl.name,
          properties: decl.members?.filter((m: any) => m.kind === 'field').map((m: any) => {
            // Check attribute first as it has resolved union types
            const attr = decl.attributes?.find((a: any) => a.fieldName === m.name);
            let typeText: string;
            
            if (attr?.type?.text && !attr.type.text.includes('...')) {
              // Use attribute type if it's complete
              typeText = attr.type.text;
            } else if (m.type?.text) {
              // Use member type
              typeText = m.type.text;
            } else {
              typeText = 'any';
            }
            
            console.log(`  Property: ${m.name} → Type: ${typeText.substring(0, 100)}`);
            return {
              name: m.name,
              type: typeText,
              defaultValue: m.default
            };
          }) || [],
          events: decl.events || [],
          slots: decl.slots || []
        };
      })
  );
}

export function toPascalCase(str: string): string {
    return str
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join('');
  }
  
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function mapType(type: string | { text: string }): string {
  // Handle complex type objects from custom-elements.json
  const typeText = typeof type === 'string' ? type : type.text;
  
  if (!typeText) return 'any';
  
  // Check if it's a union type (e.g., "Default" | "Emphasized")
  if (typeText.includes('|')) {
    return typeText;
  }
  
  const typeMap: Record<string, string> = {
    'string': 'string',
    'boolean': 'boolean',
    'number': 'number',
    'String': 'string',
    'Boolean': 'boolean',
    'Number': 'number',
    'undefined': 'undefined'
  };
  
  return typeMap[typeText] || 'any';
}