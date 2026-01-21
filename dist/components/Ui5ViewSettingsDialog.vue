<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/ViewSettingsDialog.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5ViewSettingsDialogProps {
  sortDescending?: boolean;
  groupDescending?: boolean;
  open?: boolean;
  modelValue?: boolean;
  'onConfirm'?: (event: CustomEvent) => void;
  'onCancel'?: (event: CustomEvent) => void;
  'onBefore-open'?: (event: CustomEvent) => void;
  'onOpen'?: (event: CustomEvent) => void;
  'onClose'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5ViewSettingsDialogProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  'confirm': [event: CustomEvent];
  'cancel': [event: CustomEvent];
  'before-open': [event: CustomEvent];
  'open': [event: CustomEvent];
  'close': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const sortDescendingVal = props.sortDescending;
  const groupDescendingVal = props.groupDescending;
  const modelVal = props.modelValue;
  const openProp = props.open;
  const openValue = openProp !== undefined ? openProp : modelVal;

  if (elementRef.value) {
    if (sortDescendingVal !== undefined) {
      (elementRef.value as any)['sortDescending'] = sortDescendingVal;
    }
    if (groupDescendingVal !== undefined) {
      (elementRef.value as any)['groupDescending'] = groupDescendingVal;
    }
    if (openValue !== undefined) {
      (elementRef.value as any)['open'] = openValue;
    }
  }
});
</script>

<template>
  <ui5-view-settings-dialog
    ref="elementRef"
    v-on="$attrs"
    @confirm="(event: CustomEvent) => emit('confirm', event)"
    @cancel="(event: CustomEvent) => emit('cancel', event)"
    @before-open="(event: CustomEvent) => emit('before-open', event)"
    @open="(event: CustomEvent) => emit('open', event)"
    @close="(event: CustomEvent) => {
      emit('close', event);
      if (props.modelValue !== undefined) {
        emit('update:modelValue', (event.target as any)['open']);
      }
    }"
  >
    <template v-if="$slots.sortItems">
      <div slot="sortItems" style="display: contents;">
        <slot name="sortItems" />
      </div>
    </template>
    <template v-if="$slots.filterItems">
      <div slot="filterItems" style="display: contents;">
        <slot name="filterItems" />
      </div>
    </template>
    <template v-if="$slots.groupItems">
      <div slot="groupItems" style="display: contents;">
        <slot name="groupItems" />
      </div>
    </template>
    <slot />
  </ui5-view-settings-dialog>
</template>
