<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Menu.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5MenuProps {
  headerText?: string | undefined;
  open?: boolean;
  placement?: "Top" | "Bottom" | "Start" | "End";
  horizontalAlign?: "Start" | "End" | "Center" | "Stretch";
  loading?: boolean;
  loadingDelay?: number;
  opener?: string | HTMLElement | null | undefined;
  modelValue?: boolean;
  'onItem-click'?: (event: CustomEvent) => void;
  'onBefore-open'?: (event: CustomEvent) => void;
  'onOpen'?: (event: CustomEvent) => void;
  'onBefore-close'?: (event: CustomEvent) => void;
  'onClose'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5MenuProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  'item-click': [event: CustomEvent];
  'before-open': [event: CustomEvent];
  'open': [event: CustomEvent];
  'before-close': [event: CustomEvent];
  'close': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const headerTextVal = props.headerText;
  const modelVal = props.modelValue;
  const openProp = props.open;
  const openValue = openProp !== undefined ? openProp : modelVal;
  const placementVal = props.placement;
  const horizontalAlignVal = props.horizontalAlign;
  const loadingVal = props.loading;
  const loadingDelayVal = props.loadingDelay;
  const openerVal = props.opener;

  if (elementRef.value) {
    if (headerTextVal !== undefined) {
      (elementRef.value as any)['headerText'] = headerTextVal;
    }
    if (openValue !== undefined) {
      (elementRef.value as any)['open'] = openValue;
    }
    if (placementVal !== undefined) {
      (elementRef.value as any)['placement'] = placementVal;
    }
    if (horizontalAlignVal !== undefined) {
      (elementRef.value as any)['horizontalAlign'] = horizontalAlignVal;
    }
    if (loadingVal !== undefined) {
      (elementRef.value as any)['loading'] = loadingVal;
    }
    if (loadingDelayVal !== undefined) {
      (elementRef.value as any)['loadingDelay'] = loadingDelayVal;
    }
    if (openerVal !== undefined) {
      (elementRef.value as any)['opener'] = openerVal;
    }
  }
});
</script>

<template>
  <ui5-menu
    ref="elementRef"
    v-on="$attrs"
    @item-click="(event: CustomEvent) => emit('item-click', event)"
    @before-open="(event: CustomEvent) => emit('before-open', event)"
    @open="(event: CustomEvent) => emit('open', event)"
    @before-close="(event: CustomEvent) => emit('before-close', event)"
    @close="(event: CustomEvent) => {
      emit('close', event);
      if (props.modelValue !== undefined) {
        emit('update:modelValue', (event.target as any)['open']);
      }
    }"
  >
    <slot />
  </ui5-menu>
</template>
