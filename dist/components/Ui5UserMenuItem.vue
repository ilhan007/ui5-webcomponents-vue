<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/UserMenuItem.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5UserMenuItemProps {



}

const props = defineProps<Ui5UserMenuItemProps>();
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
  <ui5-user-menu-item
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-user-menu-item>
</template>
