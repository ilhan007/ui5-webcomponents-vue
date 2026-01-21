<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/MultiComboBox.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5MultiComboboxProps {
  value?: string;
  name?: string | undefined;
  noTypeahead?: boolean;
  placeholder?: string | undefined;
  noValidation?: boolean;
  disabled?: boolean;
  valueState?: "None" | "Positive" | "Negative" | "Critical" | "Information";
  readonly?: boolean;
  required?: boolean;
  filter?: "None" | "StartsWithPerTerm" | "StartsWith" | "Contains";
  showClearIcon?: boolean;
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;
  showSelectAll?: boolean;
  open?: boolean;
  modelValue?: string;
  'onChange'?: (event: CustomEvent) => void;
  'onInput'?: (event: CustomEvent) => void;
  'onOpen'?: (event: CustomEvent) => void;
  'onClose'?: (event: CustomEvent) => void;
  'onSelection-change'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5MultiComboboxProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'update:modelValue': [value: string];
  'change': [event: CustomEvent];
  'input': [event: CustomEvent];
  'open': [event: CustomEvent];
  'close': [event: CustomEvent];
  'selection-change': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const modelVal = props.modelValue;
  const valueProp = props.value;
  const valueValue = valueProp !== undefined ? valueProp : modelVal;
  const nameVal = props.name;
  const noTypeaheadVal = props.noTypeahead;
  const placeholderVal = props.placeholder;
  const noValidationVal = props.noValidation;
  const disabledVal = props.disabled;
  const valueStateVal = props.valueState;
  const readonlyVal = props.readonly;
  const requiredVal = props.required;
  const filterVal = props.filter;
  const showClearIconVal = props.showClearIcon;
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;
  const showSelectAllVal = props.showSelectAll;
  const openVal = props.open;

  if (elementRef.value) {
    if (valueValue !== undefined) {
      (elementRef.value as any)['value'] = valueValue;
    }
    if (nameVal !== undefined) {
      (elementRef.value as any)['name'] = nameVal;
    }
    if (noTypeaheadVal !== undefined) {
      (elementRef.value as any)['noTypeahead'] = noTypeaheadVal;
    }
    if (placeholderVal !== undefined) {
      (elementRef.value as any)['placeholder'] = placeholderVal;
    }
    if (noValidationVal !== undefined) {
      (elementRef.value as any)['noValidation'] = noValidationVal;
    }
    if (disabledVal !== undefined) {
      (elementRef.value as any)['disabled'] = disabledVal;
    }
    if (valueStateVal !== undefined) {
      (elementRef.value as any)['valueState'] = valueStateVal;
    }
    if (readonlyVal !== undefined) {
      (elementRef.value as any)['readonly'] = readonlyVal;
    }
    if (requiredVal !== undefined) {
      (elementRef.value as any)['required'] = requiredVal;
    }
    if (filterVal !== undefined) {
      (elementRef.value as any)['filter'] = filterVal;
    }
    if (showClearIconVal !== undefined) {
      (elementRef.value as any)['showClearIcon'] = showClearIconVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (accessibleNameRefVal !== undefined) {
      (elementRef.value as any)['accessibleNameRef'] = accessibleNameRefVal;
    }
    if (showSelectAllVal !== undefined) {
      (elementRef.value as any)['showSelectAll'] = showSelectAllVal;
    }
    if (openVal !== undefined) {
      (elementRef.value as any)['open'] = openVal;
    }
  }
});
</script>

<template>
  <ui5-multi-combobox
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
    @selection-change="(event: CustomEvent) => emit('selection-change', event)"
  >
    <template v-if="$slots.icon">
      <div slot="icon" style="display: contents;">
        <slot name="icon" />
      </div>
    </template>
    <template v-if="$slots.valueStateMessage">
      <div slot="valueStateMessage" style="display: contents;">
        <slot name="valueStateMessage" />
      </div>
    </template>
    <slot />
  </ui5-multi-combobox>
</template>
