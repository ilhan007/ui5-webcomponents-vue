<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/SortItem.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5SortItemProps {
  text?: string | undefined;
  selected?: boolean;


}

const props = defineProps<Ui5SortItemProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const textVal = props.text;
  const selectedVal = props.selected;

  if (elementRef.value) {
    if (textVal !== undefined) {
      (elementRef.value as any)['text'] = textVal;
    }
    if (selectedVal !== undefined) {
      (elementRef.value as any)['selected'] = selectedVal;
    }
  }
});
</script>

<template>
  <ui5-sort-item
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-sort-item>
</template>
