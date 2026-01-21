<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Select.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5SelectProps {
  disabled?: boolean;
  name?: string | undefined;
  valueState?: "None" | "Positive" | "Negative" | "Critical" | "Information";
  required?: boolean;
  readonly?: boolean;
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;
  accessibleDescription?: string | undefined;
  accessibleDescriptionRef?: string | undefined;
  tooltip?: string | undefined;
  textSeparator?: "Bullet" | "Dash" | "VerticalLine";
  value?: any;
  selectedOption?: any;
  modelValue?: string;
  'onChange'?: (event: CustomEvent) => void;
  'onLive-change'?: (event: CustomEvent) => void;
  'onOpen'?: (event: CustomEvent) => void;
  'onClose'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5SelectProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'update:modelValue': [value: string];
  'change': [event: CustomEvent];
  'live-change': [event: CustomEvent];
  'open': [event: CustomEvent];
  'close': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const disabledVal = props.disabled;
  const nameVal = props.name;
  const valueStateVal = props.valueState;
  const requiredVal = props.required;
  const readonlyVal = props.readonly;
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;
  const accessibleDescriptionVal = props.accessibleDescription;
  const accessibleDescriptionRefVal = props.accessibleDescriptionRef;
  const tooltipVal = props.tooltip;
  const textSeparatorVal = props.textSeparator;
  const modelVal = props.modelValue;
  const valueProp = props.value;
  const valueValue = valueProp !== undefined ? valueProp : modelVal;
  const selectedOptionVal = props.selectedOption;

  if (elementRef.value) {
    if (disabledVal !== undefined) {
      (elementRef.value as any)['disabled'] = disabledVal;
    }
    if (nameVal !== undefined) {
      (elementRef.value as any)['name'] = nameVal;
    }
    if (valueStateVal !== undefined) {
      (elementRef.value as any)['valueState'] = valueStateVal;
    }
    if (requiredVal !== undefined) {
      (elementRef.value as any)['required'] = requiredVal;
    }
    if (readonlyVal !== undefined) {
      (elementRef.value as any)['readonly'] = readonlyVal;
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
    if (tooltipVal !== undefined) {
      (elementRef.value as any)['tooltip'] = tooltipVal;
    }
    if (textSeparatorVal !== undefined) {
      (elementRef.value as any)['textSeparator'] = textSeparatorVal;
    }
    if (valueValue !== undefined) {
      (elementRef.value as any)['value'] = valueValue;
    }
    if (selectedOptionVal !== undefined) {
      (elementRef.value as any)['selectedOption'] = selectedOptionVal;
    }
  }
});
</script>

<template>
  <ui5-select
    ref="elementRef"
    v-on="$attrs"
    @change="(event: CustomEvent) => {
      emit('change', event);
      if (props.modelValue !== undefined) {
        emit('update:modelValue', (event.target as any)['value']);
      }
    }"
    @live-change="(event: CustomEvent) => emit('live-change', event)"
    @open="(event: CustomEvent) => emit('open', event)"
    @close="(event: CustomEvent) => emit('close', event)"
  >
    <template v-if="$slots.valueStateMessage">
      <div slot="valueStateMessage" style="display: contents;">
        <slot name="valueStateMessage" />
      </div>
    </template>
    <template v-if="$slots.label">
      <div slot="label" style="display: contents;">
        <slot name="label" />
      </div>
    </template>
    <slot />
  </ui5-select>
</template>
