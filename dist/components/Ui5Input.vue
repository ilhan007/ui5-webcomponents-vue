<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Input.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5InputProps {
  disabled?: boolean;
  placeholder?: string | undefined;
  readonly?: boolean;
  required?: boolean;
  noTypeahead?: boolean;
  type?: "Text" | "Email" | "Number" | "Password" | "Tel" | "URL" | "Search";
  value?: string;
  valueState?: "None" | "Positive" | "Negative" | "Critical" | "Information";
  name?: string | undefined;
  showSuggestions?: boolean;
  maxlength?: number | undefined;
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;
  accessibleDescription?: string | undefined;
  accessibleDescriptionRef?: string | undefined;
  showClearIcon?: boolean;
  open?: boolean;
  modelValue?: string;
  'onChange'?: (event: CustomEvent) => void;
  'onInput'?: (event: CustomEvent) => void;
  'onSelect'?: (event: CustomEvent) => void;
  'onSelection-change'?: (event: CustomEvent) => void;
  'onOpen'?: (event: CustomEvent) => void;
  'onClose'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5InputProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'update:modelValue': [value: string];
  'change': [event: CustomEvent];
  'input': [event: CustomEvent];
  'select': [event: CustomEvent];
  'selection-change': [event: CustomEvent];
  'open': [event: CustomEvent];
  'close': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const disabledVal = props.disabled;
  const placeholderVal = props.placeholder;
  const readonlyVal = props.readonly;
  const requiredVal = props.required;
  const noTypeaheadVal = props.noTypeahead;
  const typeVal = props.type;
  const modelVal = props.modelValue;
  const valueProp = props.value;
  const valueValue = valueProp !== undefined ? valueProp : modelVal;
  const valueStateVal = props.valueState;
  const nameVal = props.name;
  const showSuggestionsVal = props.showSuggestions;
  const maxlengthVal = props.maxlength;
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;
  const accessibleDescriptionVal = props.accessibleDescription;
  const accessibleDescriptionRefVal = props.accessibleDescriptionRef;
  const showClearIconVal = props.showClearIcon;
  const openVal = props.open;

  if (elementRef.value) {
    if (disabledVal !== undefined) {
      (elementRef.value as any)['disabled'] = disabledVal;
    }
    if (placeholderVal !== undefined) {
      (elementRef.value as any)['placeholder'] = placeholderVal;
    }
    if (readonlyVal !== undefined) {
      (elementRef.value as any)['readonly'] = readonlyVal;
    }
    if (requiredVal !== undefined) {
      (elementRef.value as any)['required'] = requiredVal;
    }
    if (noTypeaheadVal !== undefined) {
      (elementRef.value as any)['noTypeahead'] = noTypeaheadVal;
    }
    if (typeVal !== undefined) {
      (elementRef.value as any)['type'] = typeVal;
    }
    if (valueValue !== undefined) {
      (elementRef.value as any)['value'] = valueValue;
    }
    if (valueStateVal !== undefined) {
      (elementRef.value as any)['valueState'] = valueStateVal;
    }
    if (nameVal !== undefined) {
      (elementRef.value as any)['name'] = nameVal;
    }
    if (showSuggestionsVal !== undefined) {
      (elementRef.value as any)['showSuggestions'] = showSuggestionsVal;
    }
    if (maxlengthVal !== undefined) {
      (elementRef.value as any)['maxlength'] = maxlengthVal;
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
    if (showClearIconVal !== undefined) {
      (elementRef.value as any)['showClearIcon'] = showClearIconVal;
    }
    if (openVal !== undefined) {
      (elementRef.value as any)['open'] = openVal;
    }
  }
});
</script>

<template>
  <ui5-input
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
    @selection-change="(event: CustomEvent) => emit('selection-change', event)"
    @open="(event: CustomEvent) => emit('open', event)"
    @close="(event: CustomEvent) => emit('close', event)"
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
  </ui5-input>
</template>
