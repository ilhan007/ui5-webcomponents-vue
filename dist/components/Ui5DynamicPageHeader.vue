<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/DynamicPageHeader.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5DynamicPageHeaderProps {



}

const props = defineProps<Ui5DynamicPageHeaderProps>();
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
  <ui5-dynamic-page-header
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-dynamic-page-header>
</template>
