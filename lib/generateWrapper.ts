import { ComponentMetadata } from './utils.js';
import { toPascalCase, capitalize, mapType } from './utils.js';

export function generateWrapper(pkg: string, component: ComponentMetadata): string {
  const componentName = toPascalCase(component.tagName);
  
  // Generate props interface
  const props = component.properties
    .map(p => `  ${p.name}?: ${mapType(p.type)};`)
    .join('\n');
  
  const events = component.events
    .map(e => `  'on${capitalize(e.name)}'?: (event: CustomEvent) => void;`)
    .join('\n');

  // Check for v-model support
  const hasValue = component.properties.some(p => p.name === 'value');
  const inputEvent = component.events.find(e => e.name === 'input') 
    || component.events.find(e => e.name === 'change');
  const supportsValueVModel = hasValue && inputEvent;

  const hasOpen = component.properties.some(p => p.name === 'open');
  const closeEvent = component.events.find(e => 
    e.name === 'after-close' || e.name === 'close'
  );
  const supportsOpenVModel = hasOpen && closeEvent && !supportsValueVModel;

  // Determine v-model type and prop name
  let vModelProps = '';
  let vModelPropName = '';
  let vModelEventName = '';
  
  if (supportsValueVModel) {
    vModelProps = `  modelValue?: string;`;
    vModelPropName = 'value';
    vModelEventName = inputEvent!.name;
  } else if (supportsOpenVModel) {
    vModelProps = `  modelValue?: boolean;`;
    vModelPropName = 'open';
    vModelEventName = closeEvent!.name;
  }

  // Generate named slots
  const namedSlots = component.slots && component.slots.length > 0
    ? component.slots
        .filter(s => s.name !== 'default')
        .map(s => `    <template v-if="$slots.${s.name}">
      <div slot="${s.name}" style="display: contents;">
        <slot name="${s.name}" />
      </div>
    </template>`)
        .join('\n')
    : '';

  const slots = namedSlots 
    ? `${namedSlots}\n    <slot />` 
    : '    <slot />';

  // Generate all emits
  const allEmits = component.events
    .map(e => `  '${e.name}': [event: CustomEvent];`)
    .join('\n');
  
  const vModelEmit = vModelProps 
    ? `  'update:modelValue': [value: ${supportsValueVModel ? 'string' : 'boolean'}];\n` 
    : '';
  
  const emitsList = vModelEmit + allEmits;

  // Generate event handlers - forward all events
  const eventHandlers = component.events
    .map(e => {
      if (e.name === vModelEventName) {
        // Special handling for v-model event
        return `    @${e.name}="(event: CustomEvent) => {
      emit('${e.name}', event);
      ${vModelProps ? `if (props.modelValue !== undefined) {
        emit('update:modelValue', (event.target as any)['${vModelPropName}']);
      }` : ''}
    }"`;
      }
      return `    @${e.name}="(event: CustomEvent) => emit('${e.name}', event)"`;
    })
    .join('\n');

  return `<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '${pkg}/dist/${component.className}.js';

defineOptions({
  inheritAttrs: false
});

interface ${componentName}Props {
${props}
${vModelProps}
${events}
}

const props = defineProps<${componentName}Props>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
${emitsList}
}>();

// Sync all props to the element reactively
watchEffect(() => {
${component.properties.map(p => {
  if (p.name === vModelPropName && vModelProps) {
    return `  const modelVal = props.modelValue;
  const ${p.name}Prop = props.${p.name};
  const ${p.name}Value = ${p.name}Prop !== undefined ? ${p.name}Prop : modelVal;`;
  }
  if (p.name !== vModelPropName) {
    return `  const ${p.name}Val = props.${p.name};`;
  }
  return '';
}).filter(Boolean).join('\n')}

  if (elementRef.value) {
${component.properties.map(p => {
  if (p.name === vModelPropName && vModelProps) {
    return `    if (${p.name}Value !== undefined) {
      (elementRef.value as any)['${p.name}'] = ${p.name}Value;
    }`;
  }
  if (p.name !== vModelPropName) {
    return `    if (${p.name}Val !== undefined) {
      (elementRef.value as any)['${p.name}'] = ${p.name}Val;
    }`;
  }
  return '';
}).filter(Boolean).join('\n')}
  }
});
</script>

<template>
  <${component.tagName}
    ref="elementRef"
    v-on="$attrs"
${eventHandlers}
  >
${slots}
  </${component.tagName}>
</template>
`;
}