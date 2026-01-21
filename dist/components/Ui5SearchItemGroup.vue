<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/SearchItemGroup.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5SearchItemGroupProps {



}

const props = defineProps<Ui5SearchItemGroupProps>();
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
  <ui5-search-item-group
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-search-item-group>
</template>
