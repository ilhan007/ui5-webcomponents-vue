<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/ButtonBadge.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5ButtonBadgeProps {
  design?: "InlineText" | "OverlayText" | "AttentionDot";
  text?: string;


}

const props = defineProps<Ui5ButtonBadgeProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const designVal = props.design;
  const textVal = props.text;

  if (elementRef.value) {
    if (designVal !== undefined) {
      (elementRef.value as any)['design'] = designVal;
    }
    if (textVal !== undefined) {
      (elementRef.value as any)['text'] = textVal;
    }
  }
});
</script>

<template>
  <ui5-button-badge
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-button-badge>
</template>
