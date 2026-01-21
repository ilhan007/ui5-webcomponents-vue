<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/RatingIndicator.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5RatingIndicatorProps {
  value?: number;
  max?: number;
  size?: "S" | "M" | "L";
  disabled?: boolean;
  readonly?: boolean;
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;
  required?: boolean;
  tooltip?: string | undefined;
  modelValue?: string;
  'onChange'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5RatingIndicatorProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'update:modelValue': [value: string];
  'change': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const modelVal = props.modelValue;
  const valueProp = props.value;
  const valueValue = valueProp !== undefined ? valueProp : modelVal;
  const maxVal = props.max;
  const sizeVal = props.size;
  const disabledVal = props.disabled;
  const readonlyVal = props.readonly;
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;
  const requiredVal = props.required;
  const tooltipVal = props.tooltip;

  if (elementRef.value) {
    if (valueValue !== undefined) {
      (elementRef.value as any)['value'] = valueValue;
    }
    if (maxVal !== undefined) {
      (elementRef.value as any)['max'] = maxVal;
    }
    if (sizeVal !== undefined) {
      (elementRef.value as any)['size'] = sizeVal;
    }
    if (disabledVal !== undefined) {
      (elementRef.value as any)['disabled'] = disabledVal;
    }
    if (readonlyVal !== undefined) {
      (elementRef.value as any)['readonly'] = readonlyVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (accessibleNameRefVal !== undefined) {
      (elementRef.value as any)['accessibleNameRef'] = accessibleNameRefVal;
    }
    if (requiredVal !== undefined) {
      (elementRef.value as any)['required'] = requiredVal;
    }
    if (tooltipVal !== undefined) {
      (elementRef.value as any)['tooltip'] = tooltipVal;
    }
  }
});
</script>

<template>
  <ui5-rating-indicator
    ref="elementRef"
    v-on="$attrs"
    @change="(event: CustomEvent) => {
      emit('change', event);
      if (props.modelValue !== undefined) {
        emit('update:modelValue', (event.target as any)['value']);
      }
    }"
  >
    <slot />
  </ui5-rating-indicator>
</template>
