<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/BarcodeScannerDialog.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5BarcodeScannerDialogProps {
  open?: boolean;
  modelValue?: boolean;
  'onClose'?: (event: CustomEvent) => void;
  'onScan-success'?: (event: CustomEvent) => void;
  'onScan-error'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5BarcodeScannerDialogProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  'close': [event: CustomEvent];
  'scan-success': [event: CustomEvent];
  'scan-error': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const modelVal = props.modelValue;
  const openProp = props.open;
  const openValue = openProp !== undefined ? openProp : modelVal;

  if (elementRef.value) {
    if (openValue !== undefined) {
      (elementRef.value as any)['open'] = openValue;
    }
  }
});
</script>

<template>
  <ui5-barcode-scanner-dialog
    ref="elementRef"
    v-on="$attrs"
    @close="(event: CustomEvent) => {
      emit('close', event);
      if (props.modelValue !== undefined) {
        emit('update:modelValue', (event.target as any)['open']);
      }
    }"
    @scan-success="(event: CustomEvent) => emit('scan-success', event)"
    @scan-error="(event: CustomEvent) => emit('scan-error', event)"
  >
    <template v-if="$slots.header">
      <div slot="header" style="display: contents;">
        <slot name="header" />
      </div>
    </template>
    <template v-if="$slots.footer">
      <div slot="footer" style="display: contents;">
        <slot name="footer" />
      </div>
    </template>
    <slot />
  </ui5-barcode-scanner-dialog>
</template>
