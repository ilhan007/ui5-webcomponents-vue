<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/ColorPicker.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5ColorPickerProps {
  value?: string;
  name?: string | undefined;
  simplified?: boolean;
  modelValue?: string;
  'onChange'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5ColorPickerProps>();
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
  const nameVal = props.name;
  const simplifiedVal = props.simplified;

  if (elementRef.value) {
    if (valueValue !== undefined) {
      (elementRef.value as any)['value'] = valueValue;
    }
    if (nameVal !== undefined) {
      (elementRef.value as any)['name'] = nameVal;
    }
    if (simplifiedVal !== undefined) {
      (elementRef.value as any)['simplified'] = simplifiedVal;
    }
  }
});
</script>

<template>
  <ui5-color-picker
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
  </ui5-color-picker>
</template>
