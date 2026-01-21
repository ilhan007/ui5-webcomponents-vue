<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/StepInput.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5StepInputProps {
  value?: number;
  min?: number | undefined;
  max?: number | undefined;
  step?: number;
  valueState?: "None" | "Positive" | "Negative" | "Critical" | "Information";
  required?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  placeholder?: string | undefined;
  name?: string | undefined;
  valuePrecision?: number;
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;
  modelValue?: string;
  'onChange'?: (event: CustomEvent) => void;
  'onInput'?: (event: CustomEvent) => void;
  'onValue-state-change'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5StepInputProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'update:modelValue': [value: string];
  'change': [event: CustomEvent];
  'input': [event: CustomEvent];
  'value-state-change': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const modelVal = props.modelValue;
  const valueProp = props.value;
  const valueValue = valueProp !== undefined ? valueProp : modelVal;
  const minVal = props.min;
  const maxVal = props.max;
  const stepVal = props.step;
  const valueStateVal = props.valueState;
  const requiredVal = props.required;
  const disabledVal = props.disabled;
  const readonlyVal = props.readonly;
  const placeholderVal = props.placeholder;
  const nameVal = props.name;
  const valuePrecisionVal = props.valuePrecision;
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;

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
    if (stepVal !== undefined) {
      (elementRef.value as any)['step'] = stepVal;
    }
    if (valueStateVal !== undefined) {
      (elementRef.value as any)['valueState'] = valueStateVal;
    }
    if (requiredVal !== undefined) {
      (elementRef.value as any)['required'] = requiredVal;
    }
    if (disabledVal !== undefined) {
      (elementRef.value as any)['disabled'] = disabledVal;
    }
    if (readonlyVal !== undefined) {
      (elementRef.value as any)['readonly'] = readonlyVal;
    }
    if (placeholderVal !== undefined) {
      (elementRef.value as any)['placeholder'] = placeholderVal;
    }
    if (nameVal !== undefined) {
      (elementRef.value as any)['name'] = nameVal;
    }
    if (valuePrecisionVal !== undefined) {
      (elementRef.value as any)['valuePrecision'] = valuePrecisionVal;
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
  <ui5-step-input
    ref="elementRef"
    v-on="$attrs"
    @change="(event: CustomEvent) => emit('change', event)"
    @input="(event: CustomEvent) => {
      emit('input', event);
      if (props.modelValue !== undefined) {
        emit('update:modelValue', (event.target as any)['value']);
      }
    }"
    @value-state-change="(event: CustomEvent) => emit('value-state-change', event)"
  >
    <template v-if="$slots.valueStateMessage">
      <div slot="valueStateMessage" style="display: contents;">
        <slot name="valueStateMessage" />
      </div>
    </template>
    <slot />
  </ui5-step-input>
</template>
