<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/ColorPaletteItem.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5ColorPaletteItemProps {
  value?: string;
  selected?: boolean;


}

const props = defineProps<Ui5ColorPaletteItemProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const valueVal = props.value;
  const selectedVal = props.selected;

  if (elementRef.value) {
    if (valueVal !== undefined) {
      (elementRef.value as any)['value'] = valueVal;
    }
    if (selectedVal !== undefined) {
      (elementRef.value as any)['selected'] = selectedVal;
    }
  }
});
</script>

<template>
  <ui5-color-palette-item
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-color-palette-item>
</template>
