<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/TableCell.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5TableCellProps {
  horizontalAlign?: "Start" | "End" | "Center" | "Left" | "Right" | undefined;


}

const props = defineProps<Ui5TableCellProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const horizontalAlignVal = props.horizontalAlign;

  if (elementRef.value) {
    if (horizontalAlignVal !== undefined) {
      (elementRef.value as any)['horizontalAlign'] = horizontalAlignVal;
    }
  }
});
</script>

<template>
  <ui5-table-cell
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-table-cell>
</template>
