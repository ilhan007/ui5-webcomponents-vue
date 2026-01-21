<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/UserMenuItemGroup.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5UserMenuItemGroupProps {



}

const props = defineProps<Ui5UserMenuItemGroupProps>();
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
  <ui5-user-menu-item-group
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-user-menu-item-group>
</template>
