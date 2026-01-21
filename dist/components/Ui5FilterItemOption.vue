<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/FilterItemOption.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5FilterItemOptionProps {
  text?: string | undefined;
  selected?: boolean;


}

const props = defineProps<Ui5FilterItemOptionProps>();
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
  <ui5-filter-item-option
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-filter-item-option>
</template>
