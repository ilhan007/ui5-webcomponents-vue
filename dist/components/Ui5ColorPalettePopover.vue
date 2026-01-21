<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/ColorPalettePopover.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5ColorPalettePopoverProps {
  showRecentColors?: boolean;
  showMoreColors?: boolean;
  showDefaultColor?: boolean;
  defaultColor?: string | undefined;
  open?: boolean;
  opener?: string | HTMLElement | null | undefined;
  modelValue?: boolean;
  'onItem-click'?: (event: CustomEvent) => void;
  'onClose'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5ColorPalettePopoverProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  'item-click': [event: CustomEvent];
  'close': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const showRecentColorsVal = props.showRecentColors;
  const showMoreColorsVal = props.showMoreColors;
  const showDefaultColorVal = props.showDefaultColor;
  const defaultColorVal = props.defaultColor;
  const modelVal = props.modelValue;
  const openProp = props.open;
  const openValue = openProp !== undefined ? openProp : modelVal;
  const openerVal = props.opener;

  if (elementRef.value) {
    if (showRecentColorsVal !== undefined) {
      (elementRef.value as any)['showRecentColors'] = showRecentColorsVal;
    }
    if (showMoreColorsVal !== undefined) {
      (elementRef.value as any)['showMoreColors'] = showMoreColorsVal;
    }
    if (showDefaultColorVal !== undefined) {
      (elementRef.value as any)['showDefaultColor'] = showDefaultColorVal;
    }
    if (defaultColorVal !== undefined) {
      (elementRef.value as any)['defaultColor'] = defaultColorVal;
    }
    if (openValue !== undefined) {
      (elementRef.value as any)['open'] = openValue;
    }
    if (openerVal !== undefined) {
      (elementRef.value as any)['opener'] = openerVal;
    }
  }
});
</script>

<template>
  <ui5-color-palette-popover
    ref="elementRef"
    v-on="$attrs"
    @item-click="(event: CustomEvent) => emit('item-click', event)"
    @close="(event: CustomEvent) => {
      emit('close', event);
      if (props.modelValue !== undefined) {
        emit('update:modelValue', (event.target as any)['open']);
      }
    }"
  >
    <slot />
  </ui5-color-palette-popover>
</template>
