<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/TextArea.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5TextareaProps {
  value?: string;
  disabled?: boolean;
  readonly?: boolean;
  required?: boolean;
  placeholder?: string | undefined;
  valueState?: "None" | "Positive" | "Negative" | "Critical" | "Information";
  rows?: number;
  maxlength?: number | undefined;
  showExceededText?: boolean;
  growing?: boolean;
  growingMaxRows?: number;
  name?: string | undefined;
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;
  accessibleDescription?: string | undefined;
  accessibleDescriptionRef?: string | undefined;
  modelValue?: string;
  'onChange'?: (event: CustomEvent) => void;
  'onInput'?: (event: CustomEvent) => void;
  'onSelect'?: (event: CustomEvent) => void;
  'onScroll'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5TextareaProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'update:modelValue': [value: string];
  'change': [event: CustomEvent];
  'input': [event: CustomEvent];
  'select': [event: CustomEvent];
  'scroll': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const modelVal = props.modelValue;
  const valueProp = props.value;
  const valueValue = valueProp !== undefined ? valueProp : modelVal;
  const disabledVal = props.disabled;
  const readonlyVal = props.readonly;
  const requiredVal = props.required;
  const placeholderVal = props.placeholder;
  const valueStateVal = props.valueState;
  const rowsVal = props.rows;
  const maxlengthVal = props.maxlength;
  const showExceededTextVal = props.showExceededText;
  const growingVal = props.growing;
  const growingMaxRowsVal = props.growingMaxRows;
  const nameVal = props.name;
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;
  const accessibleDescriptionVal = props.accessibleDescription;
  const accessibleDescriptionRefVal = props.accessibleDescriptionRef;

  if (elementRef.value) {
    if (valueValue !== undefined) {
      (elementRef.value as any)['value'] = valueValue;
    }
    if (disabledVal !== undefined) {
      (elementRef.value as any)['disabled'] = disabledVal;
    }
    if (readonlyVal !== undefined) {
      (elementRef.value as any)['readonly'] = readonlyVal;
    }
    if (requiredVal !== undefined) {
      (elementRef.value as any)['required'] = requiredVal;
    }
    if (placeholderVal !== undefined) {
      (elementRef.value as any)['placeholder'] = placeholderVal;
    }
    if (valueStateVal !== undefined) {
      (elementRef.value as any)['valueState'] = valueStateVal;
    }
    if (rowsVal !== undefined) {
      (elementRef.value as any)['rows'] = rowsVal;
    }
    if (maxlengthVal !== undefined) {
      (elementRef.value as any)['maxlength'] = maxlengthVal;
    }
    if (showExceededTextVal !== undefined) {
      (elementRef.value as any)['showExceededText'] = showExceededTextVal;
    }
    if (growingVal !== undefined) {
      (elementRef.value as any)['growing'] = growingVal;
    }
    if (growingMaxRowsVal !== undefined) {
      (elementRef.value as any)['growingMaxRows'] = growingMaxRowsVal;
    }
    if (nameVal !== undefined) {
      (elementRef.value as any)['name'] = nameVal;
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
  }
});
</script>

<template>
  <ui5-textarea
    ref="elementRef"
    v-on="$attrs"
    @change="(event: CustomEvent) => emit('change', event)"
    @input="(event: CustomEvent) => {
      emit('input', event);
      if (props.modelValue !== undefined) {
        emit('update:modelValue', (event.target as any)['value']);
      }
    }"
    @select="(event: CustomEvent) => emit('select', event)"
    @scroll="(event: CustomEvent) => emit('scroll', event)"
  >
    <template v-if="$slots.valueStateMessage">
      <div slot="valueStateMessage" style="display: contents;">
        <slot name="valueStateMessage" />
      </div>
    </template>
    <slot />
  </ui5-textarea>
</template>
