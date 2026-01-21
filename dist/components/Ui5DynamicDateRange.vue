<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/DynamicDateRange.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5DynamicDateRangeProps {
  value?: DynamicDateRangeValue | undefined;
  options?: string;
  modelValue?: string;
  'onChange'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5DynamicDateRangeProps>();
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
  const optionsVal = props.options;

  if (elementRef.value) {
    if (valueValue !== undefined) {
      (elementRef.value as any)['value'] = valueValue;
    }
    if (optionsVal !== undefined) {
      (elementRef.value as any)['options'] = optionsVal;
    }
  }
});
</script>

<template>
  <ui5-dynamic-date-range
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
  </ui5-dynamic-date-range>
</template>
