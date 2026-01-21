<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/SearchScope.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5SearchScopeProps {
  text?: string;
  value?: string | undefined;


}

const props = defineProps<Ui5SearchScopeProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const textVal = props.text;
  const valueVal = props.value;

  if (elementRef.value) {
    if (textVal !== undefined) {
      (elementRef.value as any)['text'] = textVal;
    }
    if (valueVal !== undefined) {
      (elementRef.value as any)['value'] = valueVal;
    }
  }
});
</script>

<template>
  <ui5-search-scope
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-search-scope>
</template>
