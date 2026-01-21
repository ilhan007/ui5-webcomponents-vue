<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/ComboBox.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5ComboboxProps {
  value?: string;
  name?: string | undefined;
  noTypeahead?: boolean;
  placeholder?: string | undefined;
  disabled?: boolean;
  valueState?: "None" | "Positive" | "Negative" | "Critical" | "Information";
  readonly?: boolean;
  required?: boolean;
  loading?: boolean;
  filter?: "None" | "StartsWithPerTerm" | "StartsWith" | "Contains";
  showClearIcon?: boolean;
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;
  open?: boolean;
  modelValue?: string;
  'onChange'?: (event: CustomEvent) => void;
  'onOpen'?: (event: CustomEvent) => void;
  'onClose'?: (event: CustomEvent) => void;
  'onInput'?: (event: CustomEvent) => void;
  'onSelection-change'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5ComboboxProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'update:modelValue': [value: string];
  'change': [event: CustomEvent];
  'open': [event: CustomEvent];
  'close': [event: CustomEvent];
  'input': [event: CustomEvent];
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
  const disabledVal = props.disabled;
  const valueStateVal = props.valueState;
  const readonlyVal = props.readonly;
  const requiredVal = props.required;
  const loadingVal = props.loading;
  const filterVal = props.filter;
  const showClearIconVal = props.showClearIcon;
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;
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
    if (loadingVal !== undefined) {
      (elementRef.value as any)['loading'] = loadingVal;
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
    if (openVal !== undefined) {
      (elementRef.value as any)['open'] = openVal;
    }
  }
});
</script>

<template>
  <ui5-combobox
    ref="elementRef"
    v-on="$attrs"
    @change="(event: CustomEvent) => emit('change', event)"
    @open="(event: CustomEvent) => emit('open', event)"
    @close="(event: CustomEvent) => emit('close', event)"
    @input="(event: CustomEvent) => {
      emit('input', event);
      if (props.modelValue !== undefined) {
        emit('update:modelValue', (event.target as any)['value']);
      }
    }"
    @selection-change="(event: CustomEvent) => emit('selection-change', event)"
  >
    <template v-if="$slots.valueStateMessage">
      <div slot="valueStateMessage" style="display: contents;">
        <slot name="valueStateMessage" />
      </div>
    </template>
    <template v-if="$slots.icon">
      <div slot="icon" style="display: contents;">
        <slot name="icon" />
      </div>
    </template>
    <slot />
  </ui5-combobox>
</template>
