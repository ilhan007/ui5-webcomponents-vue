<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/ProductSwitch.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5ProductSwitchProps {



}

const props = defineProps<Ui5ProductSwitchProps>();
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
  <ui5-product-switch
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-product-switch>
</template>
