<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/MessageStrip.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5MessageStripProps {
  design?: "Positive" | "Negative" | "Critical" | "Information" | "ColorSet1" | "ColorSet2";
  colorScheme?: string;
  hideIcon?: boolean;
  hideCloseButton?: boolean;

  'onClose'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5MessageStripProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'close': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const designVal = props.design;
  const colorSchemeVal = props.colorScheme;
  const hideIconVal = props.hideIcon;
  const hideCloseButtonVal = props.hideCloseButton;

  if (elementRef.value) {
    if (designVal !== undefined) {
      (elementRef.value as any)['design'] = designVal;
    }
    if (colorSchemeVal !== undefined) {
      (elementRef.value as any)['colorScheme'] = colorSchemeVal;
    }
    if (hideIconVal !== undefined) {
      (elementRef.value as any)['hideIcon'] = hideIconVal;
    }
    if (hideCloseButtonVal !== undefined) {
      (elementRef.value as any)['hideCloseButton'] = hideCloseButtonVal;
    }
  }
});
</script>

<template>
  <ui5-message-strip
    ref="elementRef"
    v-on="$attrs"
    @close="(event: CustomEvent) => emit('close', event)"
  >
    <template v-if="$slots.icon">
      <div slot="icon" style="display: contents;">
        <slot name="icon" />
      </div>
    </template>
    <slot />
  </ui5-message-strip>
</template>
