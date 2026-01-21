<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/ToolbarSelect.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5ToolbarSelectProps {
  width?: string | undefined;
  valueState?: "None" | "Positive" | "Negative" | "Critical" | "Information";
  disabled?: boolean;
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;
  value?: any;
  overflowPriority?: "Default" | "NeverOverflow" | "AlwaysOverflow";
  preventOverflowClosing?: boolean;
  modelValue?: string;
  'onChange'?: (event: CustomEvent) => void;
  'onOpen'?: (event: CustomEvent) => void;
  'onClose'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5ToolbarSelectProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'update:modelValue': [value: string];
  'change': [event: CustomEvent];
  'open': [event: CustomEvent];
  'close': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const widthVal = props.width;
  const valueStateVal = props.valueState;
  const disabledVal = props.disabled;
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;
  const modelVal = props.modelValue;
  const valueProp = props.value;
  const valueValue = valueProp !== undefined ? valueProp : modelVal;
  const overflowPriorityVal = props.overflowPriority;
  const preventOverflowClosingVal = props.preventOverflowClosing;

  if (elementRef.value) {
    if (widthVal !== undefined) {
      (elementRef.value as any)['width'] = widthVal;
    }
    if (valueStateVal !== undefined) {
      (elementRef.value as any)['valueState'] = valueStateVal;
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
    if (valueValue !== undefined) {
      (elementRef.value as any)['value'] = valueValue;
    }
    if (overflowPriorityVal !== undefined) {
      (elementRef.value as any)['overflowPriority'] = overflowPriorityVal;
    }
    if (preventOverflowClosingVal !== undefined) {
      (elementRef.value as any)['preventOverflowClosing'] = preventOverflowClosingVal;
    }
  }
});
</script>

<template>
  <ui5-toolbar-select
    ref="elementRef"
    v-on="$attrs"
    @change="(event: CustomEvent) => {
      emit('change', event);
      if (props.modelValue !== undefined) {
        emit('update:modelValue', (event.target as any)['value']);
      }
    }"
    @open="(event: CustomEvent) => emit('open', event)"
    @close="(event: CustomEvent) => emit('close', event)"
  >
    <template v-if="$slots.label">
      <div slot="label" style="display: contents;">
        <slot name="label" />
      </div>
    </template>
    <slot />
  </ui5-toolbar-select>
</template>
