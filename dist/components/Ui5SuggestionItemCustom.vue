<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/SuggestionItemCustom.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5SuggestionItemCustomProps {
  text?: string | undefined;


}

const props = defineProps<Ui5SuggestionItemCustomProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const textVal = props.text;

  if (elementRef.value) {
    if (textVal !== undefined) {
      (elementRef.value as any)['text'] = textVal;
    }
  }
});
</script>

<template>
  <ui5-suggestion-item-custom
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-suggestion-item-custom>
</template>
