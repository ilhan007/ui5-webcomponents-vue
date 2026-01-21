<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/ProgressIndicator.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5ProgressIndicatorProps {
  accessibleName?: string | undefined;
  hideValue?: boolean;
  value?: number;
  displayValue?: string | undefined;
  valueState?: "None" | "Positive" | "Negative" | "Critical" | "Information";


}

const props = defineProps<Ui5ProgressIndicatorProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const accessibleNameVal = props.accessibleName;
  const hideValueVal = props.hideValue;
  const valueVal = props.value;
  const displayValueVal = props.displayValue;
  const valueStateVal = props.valueState;

  if (elementRef.value) {
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (hideValueVal !== undefined) {
      (elementRef.value as any)['hideValue'] = hideValueVal;
    }
    if (valueVal !== undefined) {
      (elementRef.value as any)['value'] = valueVal;
    }
    if (displayValueVal !== undefined) {
      (elementRef.value as any)['displayValue'] = displayValueVal;
    }
    if (valueStateVal !== undefined) {
      (elementRef.value as any)['valueState'] = valueStateVal;
    }
  }
});
</script>

<template>
  <ui5-progress-indicator
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-progress-indicator>
</template>
