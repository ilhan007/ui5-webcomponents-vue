<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/SearchMessageArea.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5SearchMessageAreaProps {
  text?: string | undefined;
  description?: string | undefined;


}

const props = defineProps<Ui5SearchMessageAreaProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const textVal = props.text;
  const descriptionVal = props.description;

  if (elementRef.value) {
    if (textVal !== undefined) {
      (elementRef.value as any)['text'] = textVal;
    }
    if (descriptionVal !== undefined) {
      (elementRef.value as any)['description'] = descriptionVal;
    }
  }
});
</script>

<template>
  <ui5-search-message-area
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-search-message-area>
</template>
