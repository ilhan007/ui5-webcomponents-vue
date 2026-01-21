<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Text.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5TextProps {
  maxLines?: number;
  emptyIndicatorMode?: "On" | "Off";


}

const props = defineProps<Ui5TextProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const maxLinesVal = props.maxLines;
  const emptyIndicatorModeVal = props.emptyIndicatorMode;

  if (elementRef.value) {
    if (maxLinesVal !== undefined) {
      (elementRef.value as any)['maxLines'] = maxLinesVal;
    }
    if (emptyIndicatorModeVal !== undefined) {
      (elementRef.value as any)['emptyIndicatorMode'] = emptyIndicatorModeVal;
    }
  }
});
</script>

<template>
  <ui5-text
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-text>
</template>
