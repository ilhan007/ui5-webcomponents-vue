<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/ToolbarSpacer.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5ToolbarSpacerProps {
  width?: string | undefined;
  overflowPriority?: "Default" | "NeverOverflow" | "AlwaysOverflow";
  preventOverflowClosing?: boolean;


}

const props = defineProps<Ui5ToolbarSpacerProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const widthVal = props.width;
  const overflowPriorityVal = props.overflowPriority;
  const preventOverflowClosingVal = props.preventOverflowClosing;

  if (elementRef.value) {
    if (widthVal !== undefined) {
      (elementRef.value as any)['width'] = widthVal;
    }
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
  <ui5-toolbar-spacer
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-toolbar-spacer>
</template>
