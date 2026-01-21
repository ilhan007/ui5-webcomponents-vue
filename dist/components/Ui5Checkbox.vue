<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/CheckBox.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5CheckboxProps {
  accessibleNameRef?: string | undefined;
  accessibleName?: string | undefined;
  disabled?: boolean;
  readonly?: boolean;
  displayOnly?: boolean;
  required?: boolean;
  indeterminate?: boolean;
  checked?: boolean;
  text?: string | undefined;
  valueState?: "None" | "Positive" | "Negative" | "Critical" | "Information";
  wrappingType?: "None" | "Normal";
  name?: string | undefined;
  value?: string;
  modelValue?: string;
  'onChange'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5CheckboxProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'update:modelValue': [value: string];
  'change': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const accessibleNameRefVal = props.accessibleNameRef;
  const accessibleNameVal = props.accessibleName;
  const disabledVal = props.disabled;
  const readonlyVal = props.readonly;
  const displayOnlyVal = props.displayOnly;
  const requiredVal = props.required;
  const indeterminateVal = props.indeterminate;
  const checkedVal = props.checked;
  const textVal = props.text;
  const valueStateVal = props.valueState;
  const wrappingTypeVal = props.wrappingType;
  const nameVal = props.name;
  const modelVal = props.modelValue;
  const valueProp = props.value;
  const valueValue = valueProp !== undefined ? valueProp : modelVal;

  if (elementRef.value) {
    if (accessibleNameRefVal !== undefined) {
      (elementRef.value as any)['accessibleNameRef'] = accessibleNameRefVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (disabledVal !== undefined) {
      (elementRef.value as any)['disabled'] = disabledVal;
    }
    if (readonlyVal !== undefined) {
      (elementRef.value as any)['readonly'] = readonlyVal;
    }
    if (displayOnlyVal !== undefined) {
      (elementRef.value as any)['displayOnly'] = displayOnlyVal;
    }
    if (requiredVal !== undefined) {
      (elementRef.value as any)['required'] = requiredVal;
    }
    if (indeterminateVal !== undefined) {
      (elementRef.value as any)['indeterminate'] = indeterminateVal;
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
    if (wrappingTypeVal !== undefined) {
      (elementRef.value as any)['wrappingType'] = wrappingTypeVal;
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
  <ui5-checkbox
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
  </ui5-checkbox>
</template>
