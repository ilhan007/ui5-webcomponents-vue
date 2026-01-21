<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/TimePicker.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5TimePickerProps {
  value?: string;
  name?: string | undefined;
  valueState?: "None" | "Positive" | "Negative" | "Critical" | "Information";
  disabled?: boolean;
  readonly?: boolean;
  placeholder?: string | undefined;
  formatPattern?: string | undefined;
  open?: boolean;
  required?: boolean;
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;
  accessibleDescription?: string | undefined;
  accessibleDescriptionRef?: string | undefined;
  dateValue?: any;
  modelValue?: string;
  'onChange'?: (event: CustomEvent) => void;
  'onInput'?: (event: CustomEvent) => void;
  'onOpen'?: (event: CustomEvent) => void;
  'onClose'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5TimePickerProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'update:modelValue': [value: string];
  'change': [event: CustomEvent];
  'input': [event: CustomEvent];
  'open': [event: CustomEvent];
  'close': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const modelVal = props.modelValue;
  const valueProp = props.value;
  const valueValue = valueProp !== undefined ? valueProp : modelVal;
  const nameVal = props.name;
  const valueStateVal = props.valueState;
  const disabledVal = props.disabled;
  const readonlyVal = props.readonly;
  const placeholderVal = props.placeholder;
  const formatPatternVal = props.formatPattern;
  const openVal = props.open;
  const requiredVal = props.required;
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;
  const accessibleDescriptionVal = props.accessibleDescription;
  const accessibleDescriptionRefVal = props.accessibleDescriptionRef;
  const dateValueVal = props.dateValue;

  if (elementRef.value) {
    if (valueValue !== undefined) {
      (elementRef.value as any)['value'] = valueValue;
    }
    if (nameVal !== undefined) {
      (elementRef.value as any)['name'] = nameVal;
    }
    if (valueStateVal !== undefined) {
      (elementRef.value as any)['valueState'] = valueStateVal;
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
    if (formatPatternVal !== undefined) {
      (elementRef.value as any)['formatPattern'] = formatPatternVal;
    }
    if (openVal !== undefined) {
      (elementRef.value as any)['open'] = openVal;
    }
    if (requiredVal !== undefined) {
      (elementRef.value as any)['required'] = requiredVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (accessibleNameRefVal !== undefined) {
      (elementRef.value as any)['accessibleNameRef'] = accessibleNameRefVal;
    }
    if (accessibleDescriptionVal !== undefined) {
      (elementRef.value as any)['accessibleDescription'] = accessibleDescriptionVal;
    }
    if (accessibleDescriptionRefVal !== undefined) {
      (elementRef.value as any)['accessibleDescriptionRef'] = accessibleDescriptionRefVal;
    }
    if (dateValueVal !== undefined) {
      (elementRef.value as any)['dateValue'] = dateValueVal;
    }
  }
});
</script>

<template>
  <ui5-time-picker
    ref="elementRef"
    v-on="$attrs"
    @change="(event: CustomEvent) => emit('change', event)"
    @input="(event: CustomEvent) => {
      emit('input', event);
      if (props.modelValue !== undefined) {
        emit('update:modelValue', (event.target as any)['value']);
      }
    }"
    @open="(event: CustomEvent) => emit('open', event)"
    @close="(event: CustomEvent) => emit('close', event)"
  >
    <template v-if="$slots.valueStateMessage">
      <div slot="valueStateMessage" style="display: contents;">
        <slot name="valueStateMessage" />
      </div>
    </template>
    <slot />
  </ui5-time-picker>
</template>
