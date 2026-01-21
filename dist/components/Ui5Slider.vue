<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Slider.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5SliderProps {
  value?: number;
  min?: number;
  max?: number;
  name?: string | undefined;
  step?: number;
  labelInterval?: number;
  showTickmarks?: boolean;
  showTooltip?: boolean;
  editableTooltip?: boolean;
  disabled?: boolean;
  accessibleName?: string | undefined;
  modelValue?: string;
  'onChange'?: (event: CustomEvent) => void;
  'onInput'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5SliderProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'update:modelValue': [value: string];
  'change': [event: CustomEvent];
  'input': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const modelVal = props.modelValue;
  const valueProp = props.value;
  const valueValue = valueProp !== undefined ? valueProp : modelVal;
  const minVal = props.min;
  const maxVal = props.max;
  const nameVal = props.name;
  const stepVal = props.step;
  const labelIntervalVal = props.labelInterval;
  const showTickmarksVal = props.showTickmarks;
  const showTooltipVal = props.showTooltip;
  const editableTooltipVal = props.editableTooltip;
  const disabledVal = props.disabled;
  const accessibleNameVal = props.accessibleName;

  if (elementRef.value) {
    if (valueValue !== undefined) {
      (elementRef.value as any)['value'] = valueValue;
    }
    if (minVal !== undefined) {
      (elementRef.value as any)['min'] = minVal;
    }
    if (maxVal !== undefined) {
      (elementRef.value as any)['max'] = maxVal;
    }
    if (nameVal !== undefined) {
      (elementRef.value as any)['name'] = nameVal;
    }
    if (stepVal !== undefined) {
      (elementRef.value as any)['step'] = stepVal;
    }
    if (labelIntervalVal !== undefined) {
      (elementRef.value as any)['labelInterval'] = labelIntervalVal;
    }
    if (showTickmarksVal !== undefined) {
      (elementRef.value as any)['showTickmarks'] = showTickmarksVal;
    }
    if (showTooltipVal !== undefined) {
      (elementRef.value as any)['showTooltip'] = showTooltipVal;
    }
    if (editableTooltipVal !== undefined) {
      (elementRef.value as any)['editableTooltip'] = editableTooltipVal;
    }
    if (disabledVal !== undefined) {
      (elementRef.value as any)['disabled'] = disabledVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
  }
});
</script>

<template>
  <ui5-slider
    ref="elementRef"
    v-on="$attrs"
    @change="(event: CustomEvent) => emit('change', event)"
    @input="(event: CustomEvent) => {
      emit('input', event);
      if (props.modelValue !== undefined) {
        emit('update:modelValue', (event.target as any)['value']);
      }
    }"
  >
    <slot />
  </ui5-slider>
</template>
