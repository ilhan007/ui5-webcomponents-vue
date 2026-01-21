<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/RadioButton.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5RadioButtonProps {
  disabled?: boolean;
  readonly?: boolean;
  required?: boolean;
  checked?: boolean;
  text?: string | undefined;
  valueState?: "None" | "Positive" | "Negative" | "Critical" | "Information";
  name?: string | undefined;
  value?: string;
  wrappingType?: "None" | "Normal";
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;
  modelValue?: string;
  'onChange'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5RadioButtonProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'update:modelValue': [value: string];
  'change': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const disabledVal = props.disabled;
  const readonlyVal = props.readonly;
  const requiredVal = props.required;
  const checkedVal = props.checked;
  const textVal = props.text;
  const valueStateVal = props.valueState;
  const nameVal = props.name;
  const modelVal = props.modelValue;
  const valueProp = props.value;
  const valueValue = valueProp !== undefined ? valueProp : modelVal;
  const wrappingTypeVal = props.wrappingType;
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;

  if (elementRef.value) {
    if (disabledVal !== undefined) {
      (elementRef.value as any)['disabled'] = disabledVal;
    }
    if (readonlyVal !== undefined) {
      (elementRef.value as any)['readonly'] = readonlyVal;
    }
    if (requiredVal !== undefined) {
      (elementRef.value as any)['required'] = requiredVal;
    }
    if (checkedVal !== undefined) {
      (elementRef.value as any)['checked'] = checkedVal;
    }
    if (textVal !== undefined) {
      (elementRef.value as any)['text'] = textVal;
    }
    if (valueStateVal !== undefined) {
      (elementRef.value as any)['valueState'] = valueStateVal;
    }
    if (nameVal !== undefined) {
      (elementRef.value as any)['name'] = nameVal;
    }
    if (valueValue !== undefined) {
      (elementRef.value as any)['value'] = valueValue;
    }
    if (wrappingTypeVal !== undefined) {
      (elementRef.value as any)['wrappingType'] = wrappingTypeVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (accessibleNameRefVal !== undefined) {
      (elementRef.value as any)['accessibleNameRef'] = accessibleNameRefVal;
    }
  }
});
</script>

<template>
  <ui5-radio-button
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
  </ui5-radio-button>
</template>
