<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/UserSettingsDialog.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5UserSettingsDialogProps {
  open?: boolean;
  headerText?: string | undefined;
  showSearchField?: boolean;
  modelValue?: boolean;
  'onSelection-change'?: (event: CustomEvent) => void;
  'onOpen'?: (event: CustomEvent) => void;
  'onBefore-close'?: (event: CustomEvent) => void;
  'onClose'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5UserSettingsDialogProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  'selection-change': [event: CustomEvent];
  'open': [event: CustomEvent];
  'before-close': [event: CustomEvent];
  'close': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const modelVal = props.modelValue;
  const openProp = props.open;
  const openValue = openProp !== undefined ? openProp : modelVal;
  const headerTextVal = props.headerText;
  const showSearchFieldVal = props.showSearchField;

  if (elementRef.value) {
    if (openValue !== undefined) {
      (elementRef.value as any)['open'] = openValue;
    }
    if (headerTextVal !== undefined) {
      (elementRef.value as any)['headerText'] = headerTextVal;
    }
    if (showSearchFieldVal !== undefined) {
      (elementRef.value as any)['showSearchField'] = showSearchFieldVal;
    }
  }
});
</script>

<template>
  <ui5-user-settings-dialog
    ref="elementRef"
    v-on="$attrs"
    @selection-change="(event: CustomEvent) => emit('selection-change', event)"
    @open="(event: CustomEvent) => emit('open', event)"
    @before-close="(event: CustomEvent) => emit('before-close', event)"
    @close="(event: CustomEvent) => {
      emit('close', event);
      if (props.modelValue !== undefined) {
        emit('update:modelValue', (event.target as any)['open']);
      }
    }"
  >
    <template v-if="$slots.fixedItems">
      <div slot="fixedItems" style="display: contents;">
        <slot name="fixedItems" />
      </div>
    </template>
    <slot />
  </ui5-user-settings-dialog>
</template>
