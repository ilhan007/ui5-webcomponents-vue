<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/SearchItemShowMore.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5SearchItemShowMoreProps {
  itemsToShowCount?: number | undefined;
  selected?: boolean;

  'onClick'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5SearchItemShowMoreProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'click': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const itemsToShowCountVal = props.itemsToShowCount;
  const selectedVal = props.selected;

  if (elementRef.value) {
    if (itemsToShowCountVal !== undefined) {
      (elementRef.value as any)['itemsToShowCount'] = itemsToShowCountVal;
    }
    if (selectedVal !== undefined) {
      (elementRef.value as any)['selected'] = selectedVal;
    }
  }
});
</script>

<template>
  <ui5-search-item-show-more
    ref="elementRef"
    v-on="$attrs"
    @click="(event: CustomEvent) => emit('click', event)"
  >
    <slot />
  </ui5-search-item-show-more>
</template>
