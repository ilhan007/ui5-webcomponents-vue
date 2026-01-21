<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/TableSelection.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5TableSelectionProps {
  mode?: "None" | "Single" | "Multiple";
  selected?: string;

  'onChange'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5TableSelectionProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'change': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const modeVal = props.mode;
  const selectedVal = props.selected;

  if (elementRef.value) {
    if (modeVal !== undefined) {
      (elementRef.value as any)['mode'] = modeVal;
    }
    if (selectedVal !== undefined) {
      (elementRef.value as any)['selected'] = selectedVal;
    }
  }
});
</script>

<template>
  <ui5-table-selection
    ref="elementRef"
    v-on="$attrs"
    @change="(event: CustomEvent) => emit('change', event)"
  >
    <slot />
  </ui5-table-selection>
</template>
