<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/FileUploader.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5FileUploaderProps {
  accept?: string | undefined;
  hideInput?: boolean;
  disabled?: boolean;
  multiple?: boolean;
  name?: string | undefined;
  placeholder?: string | undefined;
  value?: string;
  maxFileSize?: number | undefined;
  valueState?: "None" | "Positive" | "Negative" | "Critical" | "Information";
  required?: boolean;
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;
  accessibleDescription?: string | undefined;
  accessibleDescriptionRef?: string | undefined;
  files?: any;
  modelValue?: string;
  'onChange'?: (event: CustomEvent) => void;
  'onFile-size-exceed'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5FileUploaderProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'update:modelValue': [value: string];
  'change': [event: CustomEvent];
  'file-size-exceed': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const acceptVal = props.accept;
  const hideInputVal = props.hideInput;
  const disabledVal = props.disabled;
  const multipleVal = props.multiple;
  const nameVal = props.name;
  const placeholderVal = props.placeholder;
  const modelVal = props.modelValue;
  const valueProp = props.value;
  const valueValue = valueProp !== undefined ? valueProp : modelVal;
  const maxFileSizeVal = props.maxFileSize;
  const valueStateVal = props.valueState;
  const requiredVal = props.required;
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;
  const accessibleDescriptionVal = props.accessibleDescription;
  const accessibleDescriptionRefVal = props.accessibleDescriptionRef;
  const filesVal = props.files;

  if (elementRef.value) {
    if (acceptVal !== undefined) {
      (elementRef.value as any)['accept'] = acceptVal;
    }
    if (hideInputVal !== undefined) {
      (elementRef.value as any)['hideInput'] = hideInputVal;
    }
    if (disabledVal !== undefined) {
      (elementRef.value as any)['disabled'] = disabledVal;
    }
    if (multipleVal !== undefined) {
      (elementRef.value as any)['multiple'] = multipleVal;
    }
    if (nameVal !== undefined) {
      (elementRef.value as any)['name'] = nameVal;
    }
    if (placeholderVal !== undefined) {
      (elementRef.value as any)['placeholder'] = placeholderVal;
    }
    if (valueValue !== undefined) {
      (elementRef.value as any)['value'] = valueValue;
    }
    if (maxFileSizeVal !== undefined) {
      (elementRef.value as any)['maxFileSize'] = maxFileSizeVal;
    }
    if (valueStateVal !== undefined) {
      (elementRef.value as any)['valueState'] = valueStateVal;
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
    if (filesVal !== undefined) {
      (elementRef.value as any)['files'] = filesVal;
    }
  }
});
</script>

<template>
  <ui5-file-uploader
    ref="elementRef"
    v-on="$attrs"
    @change="(event: CustomEvent) => {
      emit('change', event);
      if (props.modelValue !== undefined) {
        emit('update:modelValue', (event.target as any)['value']);
      }
    }"
    @file-size-exceed="(event: CustomEvent) => emit('file-size-exceed', event)"
  >
    <template v-if="$slots.valueStateMessage">
      <div slot="valueStateMessage" style="display: contents;">
        <slot name="valueStateMessage" />
      </div>
    </template>
    <slot />
  </ui5-file-uploader>
</template>
