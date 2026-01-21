<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/TableGrowing.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5TableGrowingProps {
  mode?: "Button" | "Scroll";
  text?: string | undefined;
  subtext?: string | undefined;

  'onLoad-more'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5TableGrowingProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'load-more': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const modeVal = props.mode;
  const textVal = props.text;
  const subtextVal = props.subtext;

  if (elementRef.value) {
    if (modeVal !== undefined) {
      (elementRef.value as any)['mode'] = modeVal;
    }
    if (textVal !== undefined) {
      (elementRef.value as any)['text'] = textVal;
    }
    if (subtextVal !== undefined) {
      (elementRef.value as any)['subtext'] = subtextVal;
    }
  }
});
</script>

<template>
  <ui5-table-growing
    ref="elementRef"
    v-on="$attrs"
    @load-more="(event: CustomEvent) => emit('load-more', event)"
  >
    <slot />
  </ui5-table-growing>
</template>
