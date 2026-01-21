<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/BusyIndicator.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5BusyIndicatorProps {
  text?: string | undefined;
  size?: "S" | "M" | "L";
  active?: boolean;
  delay?: number;
  textPlacement?: "Top" | "Bottom";


}

const props = defineProps<Ui5BusyIndicatorProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const textVal = props.text;
  const sizeVal = props.size;
  const activeVal = props.active;
  const delayVal = props.delay;
  const textPlacementVal = props.textPlacement;

  if (elementRef.value) {
    if (textVal !== undefined) {
      (elementRef.value as any)['text'] = textVal;
    }
    if (sizeVal !== undefined) {
      (elementRef.value as any)['size'] = sizeVal;
    }
    if (activeVal !== undefined) {
      (elementRef.value as any)['active'] = activeVal;
    }
    if (delayVal !== undefined) {
      (elementRef.value as any)['delay'] = delayVal;
    }
    if (textPlacementVal !== undefined) {
      (elementRef.value as any)['textPlacement'] = textPlacementVal;
    }
  }
});
</script>

<template>
  <ui5-busy-indicator
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-busy-indicator>
</template>
