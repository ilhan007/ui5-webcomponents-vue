<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/ToolbarSeparator.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5ToolbarSeparatorProps {
  overflowPriority?: "Default" | "NeverOverflow" | "AlwaysOverflow";
  preventOverflowClosing?: boolean;


}

const props = defineProps<Ui5ToolbarSeparatorProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const overflowPriorityVal = props.overflowPriority;
  const preventOverflowClosingVal = props.preventOverflowClosing;

  if (elementRef.value) {
    if (overflowPriorityVal !== undefined) {
      (elementRef.value as any)['overflowPriority'] = overflowPriorityVal;
    }
    if (preventOverflowClosingVal !== undefined) {
      (elementRef.value as any)['preventOverflowClosing'] = preventOverflowClosingVal;
    }
  }
});
</script>

<template>
  <ui5-toolbar-separator
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-toolbar-separator>
</template>
