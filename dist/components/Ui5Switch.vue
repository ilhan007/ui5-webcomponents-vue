<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Switch.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5SwitchProps {
  design?: "Textual" | "Graphical";
  checked?: boolean;
  disabled?: boolean;
  textOn?: string | undefined;
  textOff?: string | undefined;
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;
  tooltip?: string | undefined;
  required?: boolean;
  name?: string | undefined;
  value?: string;
  modelValue?: string;
  'onChange'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5SwitchProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'update:modelValue': [value: string];
  'change': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const designVal = props.design;
  const checkedVal = props.checked;
  const disabledVal = props.disabled;
  const textOnVal = props.textOn;
  const textOffVal = props.textOff;
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;
  const tooltipVal = props.tooltip;
  const requiredVal = props.required;
  const nameVal = props.name;
  const modelVal = props.modelValue;
  const valueProp = props.value;
  const valueValue = valueProp !== undefined ? valueProp : modelVal;

  if (elementRef.value) {
    if (designVal !== undefined) {
      (elementRef.value as any)['design'] = designVal;
    }
    if (checkedVal !== undefined) {
      (elementRef.value as any)['checked'] = checkedVal;
    }
    if (disabledVal !== undefined) {
      (elementRef.value as any)['disabled'] = disabledVal;
    }
    if (textOnVal !== undefined) {
      (elementRef.value as any)['textOn'] = textOnVal;
    }
    if (textOffVal !== undefined) {
      (elementRef.value as any)['textOff'] = textOffVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (accessibleNameRefVal !== undefined) {
      (elementRef.value as any)['accessibleNameRef'] = accessibleNameRefVal;
    }
    if (tooltipVal !== undefined) {
      (elementRef.value as any)['tooltip'] = tooltipVal;
    }
    if (requiredVal !== undefined) {
      (elementRef.value as any)['required'] = requiredVal;
    }
    if (nameVal !== undefined) {
      (elementRef.value as any)['name'] = nameVal;
    }
    if (valueValue !== undefined) {
      (elementRef.value as any)['value'] = valueValue;
    }
  }
});
</script>

<template>
  <ui5-switch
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
  </ui5-switch>
</template>
