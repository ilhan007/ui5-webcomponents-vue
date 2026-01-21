<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/MenuItemGroup.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5MenuItemGroupProps {
  checkMode?: "None" | "Single" | "Multiple";


}

const props = defineProps<Ui5MenuItemGroupProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const checkModeVal = props.checkMode;

  if (elementRef.value) {
    if (checkModeVal !== undefined) {
      (elementRef.value as any)['checkMode'] = checkModeVal;
    }
  }
});
</script>

<template>
  <ui5-menu-item-group
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-menu-item-group>
</template>
