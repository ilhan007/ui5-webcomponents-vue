<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/RangeSlider.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5RangeSliderProps {
  startValue?: any;
  endValue?: any;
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

  'onChange'?: (event: CustomEvent) => void;
  'onInput'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5RangeSliderProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'change': [event: CustomEvent];
  'input': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const startValueVal = props.startValue;
  const endValueVal = props.endValue;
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
    if (startValueVal !== undefined) {
      (elementRef.value as any)['startValue'] = startValueVal;
    }
    if (endValueVal !== undefined) {
      (elementRef.value as any)['endValue'] = endValueVal;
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
  <ui5-range-slider
    ref="elementRef"
    v-on="$attrs"
    @change="(event: CustomEvent) => emit('change', event)"
    @input="(event: CustomEvent) => emit('input', event)"
  >
    <slot />
  </ui5-range-slider>
</template>
