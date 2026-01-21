<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Breadcrumbs.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5BreadcrumbsProps {
  design?: "Standard" | "NoCurrentPage";
  separators?: "Slash" | "BackSlash" | "DoubleBackSlash" | "DoubleGreaterThan" | "DoubleSlash" | "GreaterThan";

  'onItem-click'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5BreadcrumbsProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'item-click': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const designVal = props.design;
  const separatorsVal = props.separators;

  if (elementRef.value) {
    if (designVal !== undefined) {
      (elementRef.value as any)['design'] = designVal;
    }
    if (separatorsVal !== undefined) {
      (elementRef.value as any)['separators'] = separatorsVal;
    }
  }
});
</script>

<template>
  <ui5-breadcrumbs
    ref="elementRef"
    v-on="$attrs"
    @item-click="(event: CustomEvent) => emit('item-click', event)"
  >
    <slot />
  </ui5-breadcrumbs>
</template>
