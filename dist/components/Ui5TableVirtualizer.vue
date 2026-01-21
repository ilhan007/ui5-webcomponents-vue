<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/TableVirtualizer.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5TableVirtualizerProps {
  rowHeight?: number;
  rowCount?: number;
  extraRows?: number;

  'onRange-change'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5TableVirtualizerProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'range-change': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const rowHeightVal = props.rowHeight;
  const rowCountVal = props.rowCount;
  const extraRowsVal = props.extraRows;

  if (elementRef.value) {
    if (rowHeightVal !== undefined) {
      (elementRef.value as any)['rowHeight'] = rowHeightVal;
    }
    if (rowCountVal !== undefined) {
      (elementRef.value as any)['rowCount'] = rowCountVal;
    }
    if (extraRowsVal !== undefined) {
      (elementRef.value as any)['extraRows'] = extraRowsVal;
    }
  }
});
</script>

<template>
  <ui5-table-virtualizer
    ref="elementRef"
    v-on="$attrs"
    @range-change="(event: CustomEvent) => emit('range-change', event)"
  >
    <slot />
  </ui5-table-virtualizer>
</template>
