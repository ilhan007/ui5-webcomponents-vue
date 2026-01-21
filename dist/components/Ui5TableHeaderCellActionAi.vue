<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/TableHeaderCellActionAI.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5TableHeaderCellActionAiProps {


  'onClick'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5TableHeaderCellActionAiProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'click': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {


  if (elementRef.value) {

  }
});
</script>

<template>
  <ui5-table-header-cell-action-ai
    ref="elementRef"
    v-on="$attrs"
    @click="(event: CustomEvent) => emit('click', event)"
  >
    <slot />
  </ui5-table-header-cell-action-ai>
</template>
