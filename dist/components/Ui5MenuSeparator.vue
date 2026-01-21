<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/MenuSeparator.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5MenuSeparatorProps {



}

const props = defineProps<Ui5MenuSeparatorProps>();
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
  <ui5-menu-separator
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-menu-separator>
</template>
