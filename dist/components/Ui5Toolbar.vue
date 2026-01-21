<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Toolbar.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5ToolbarProps {
  alignContent?: "Start" | "End";
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;
  design?: "Transparent" | "Solid";


}

const props = defineProps<Ui5ToolbarProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const alignContentVal = props.alignContent;
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;
  const designVal = props.design;

  if (elementRef.value) {
    if (alignContentVal !== undefined) {
      (elementRef.value as any)['alignContent'] = alignContentVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (accessibleNameRefVal !== undefined) {
      (elementRef.value as any)['accessibleNameRef'] = accessibleNameRefVal;
    }
    if (designVal !== undefined) {
      (elementRef.value as any)['design'] = designVal;
    }
  }
});
</script>

<template>
  <ui5-toolbar
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-toolbar>
</template>
