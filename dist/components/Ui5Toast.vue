<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Toast.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5ToastProps {
  duration?: number;
  placement?: "TopStart" | "TopCenter" | "TopEnd" | "MiddleStart" | "MiddleCenter" | "MiddleEnd" | "BottomStart" | "BottomCenter" | "BottomEnd";
  open?: boolean;
  modelValue?: boolean;
  'onClose'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5ToastProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  'close': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const durationVal = props.duration;
  const placementVal = props.placement;
  const modelVal = props.modelValue;
  const openProp = props.open;
  const openValue = openProp !== undefined ? openProp : modelVal;

  if (elementRef.value) {
    if (durationVal !== undefined) {
      (elementRef.value as any)['duration'] = durationVal;
    }
    if (placementVal !== undefined) {
      (elementRef.value as any)['placement'] = placementVal;
    }
    if (openValue !== undefined) {
      (elementRef.value as any)['open'] = openValue;
    }
  }
});
</script>

<template>
  <ui5-toast
    ref="elementRef"
    v-on="$attrs"
    @close="(event: CustomEvent) => {
      emit('close', event);
      if (props.modelValue !== undefined) {
        emit('update:modelValue', (event.target as any)['open']);
      }
    }"
  >
    <slot />
  </ui5-toast>
</template>
