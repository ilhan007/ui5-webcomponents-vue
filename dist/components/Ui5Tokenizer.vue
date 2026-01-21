<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Tokenizer.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5TokenizerProps {
  readonly?: boolean;
  multiLine?: boolean;
  name?: string | undefined;
  showClearAll?: boolean;
  disabled?: boolean;
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;

  'onToken-delete'?: (event: CustomEvent) => void;
  'onSelection-change'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5TokenizerProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'token-delete': [event: CustomEvent];
  'selection-change': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const readonlyVal = props.readonly;
  const multiLineVal = props.multiLine;
  const nameVal = props.name;
  const showClearAllVal = props.showClearAll;
  const disabledVal = props.disabled;
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;

  if (elementRef.value) {
    if (readonlyVal !== undefined) {
      (elementRef.value as any)['readonly'] = readonlyVal;
    }
    if (multiLineVal !== undefined) {
      (elementRef.value as any)['multiLine'] = multiLineVal;
    }
    if (nameVal !== undefined) {
      (elementRef.value as any)['name'] = nameVal;
    }
    if (showClearAllVal !== undefined) {
      (elementRef.value as any)['showClearAll'] = showClearAllVal;
    }
    if (disabledVal !== undefined) {
      (elementRef.value as any)['disabled'] = disabledVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (accessibleNameRefVal !== undefined) {
      (elementRef.value as any)['accessibleNameRef'] = accessibleNameRefVal;
    }
  }
});
</script>

<template>
  <ui5-tokenizer
    ref="elementRef"
    v-on="$attrs"
    @token-delete="(event: CustomEvent) => emit('token-delete', event)"
    @selection-change="(event: CustomEvent) => emit('selection-change', event)"
  >
    <slot />
  </ui5-tokenizer>
</template>
