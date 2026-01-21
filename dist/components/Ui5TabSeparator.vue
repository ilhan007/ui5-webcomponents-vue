<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/TabSeparator.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5TabSeparatorProps {



}

const props = defineProps<Ui5TabSeparatorProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {


  if (elementRef.value) {

  }
});
</script>

<template>
  <ui5-tab-separator
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-tab-separator>
</template>
