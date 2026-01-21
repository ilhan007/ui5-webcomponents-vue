<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/ColorPalette.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5ColorPaletteProps {


  'onItem-click'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5ColorPaletteProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'item-click': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {


  if (elementRef.value) {

  }
});
</script>

<template>
  <ui5-color-palette
    ref="elementRef"
    v-on="$attrs"
    @item-click="(event: CustomEvent) => emit('item-click', event)"
  >
    <slot />
  </ui5-color-palette>
</template>
