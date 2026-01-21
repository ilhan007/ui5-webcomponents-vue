<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/TableSelectionMulti.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5TableSelectionMultiProps {
  selected?: string | undefined;
  headerSelector?: "SelectAll" | "ClearAll";
  behavior?: "RowSelector" | "RowOnly";

  'onChange'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5TableSelectionMultiProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'change': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const selectedVal = props.selected;
  const headerSelectorVal = props.headerSelector;
  const behaviorVal = props.behavior;

  if (elementRef.value) {
    if (selectedVal !== undefined) {
      (elementRef.value as any)['selected'] = selectedVal;
    }
    if (headerSelectorVal !== undefined) {
      (elementRef.value as any)['headerSelector'] = headerSelectorVal;
    }
    if (behaviorVal !== undefined) {
      (elementRef.value as any)['behavior'] = behaviorVal;
    }
  }
});
</script>

<template>
  <ui5-table-selection-multi
    ref="elementRef"
    v-on="$attrs"
    @change="(event: CustomEvent) => emit('change', event)"
  >
    <slot />
  </ui5-table-selection-multi>
</template>
