<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/ShellBarSpacer.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5ShellbarSpacerProps {



}

const props = defineProps<Ui5ShellbarSpacerProps>();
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
  <ui5-shellbar-spacer
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-shellbar-spacer>
</template>
