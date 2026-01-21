<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/TableRowActionNavigation.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5TableRowActionNavigationProps {
  interactive?: boolean;
  invisible?: boolean;

  'onClick'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5TableRowActionNavigationProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'click': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const interactiveVal = props.interactive;
  const invisibleVal = props.invisible;

  if (elementRef.value) {
    if (interactiveVal !== undefined) {
      (elementRef.value as any)['interactive'] = interactiveVal;
    }
    if (invisibleVal !== undefined) {
      (elementRef.value as any)['invisible'] = invisibleVal;
    }
  }
});
</script>

<template>
  <ui5-table-row-action-navigation
    ref="elementRef"
    v-on="$attrs"
    @click="(event: CustomEvent) => emit('click', event)"
  >
    <slot />
  </ui5-table-row-action-navigation>
</template>
