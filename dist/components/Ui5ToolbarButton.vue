<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/ToolbarButton.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5ToolbarButtonProps {
  disabled?: boolean;
  design?: "Transparent" | "Default" | "Positive" | "Negative" | "Emphasized" | "Attention";
  icon?: string | undefined;
  endIcon?: string | undefined;
  tooltip?: string | undefined;
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;
  accessibilityAttributes?: any;
  text?: string | undefined;
  showOverflowText?: boolean;
  width?: string | undefined;
  overflowPriority?: "Default" | "NeverOverflow" | "AlwaysOverflow";
  preventOverflowClosing?: boolean;

  'onClick'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5ToolbarButtonProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'click': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const disabledVal = props.disabled;
  const designVal = props.design;
  const iconVal = props.icon;
  const endIconVal = props.endIcon;
  const tooltipVal = props.tooltip;
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;
  const accessibilityAttributesVal = props.accessibilityAttributes;
  const textVal = props.text;
  const showOverflowTextVal = props.showOverflowText;
  const widthVal = props.width;
  const overflowPriorityVal = props.overflowPriority;
  const preventOverflowClosingVal = props.preventOverflowClosing;

  if (elementRef.value) {
    if (disabledVal !== undefined) {
      (elementRef.value as any)['disabled'] = disabledVal;
    }
    if (designVal !== undefined) {
      (elementRef.value as any)['design'] = designVal;
    }
    if (iconVal !== undefined) {
      (elementRef.value as any)['icon'] = iconVal;
    }
    if (endIconVal !== undefined) {
      (elementRef.value as any)['endIcon'] = endIconVal;
    }
    if (tooltipVal !== undefined) {
      (elementRef.value as any)['tooltip'] = tooltipVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (accessibleNameRefVal !== undefined) {
      (elementRef.value as any)['accessibleNameRef'] = accessibleNameRefVal;
    }
    if (accessibilityAttributesVal !== undefined) {
      (elementRef.value as any)['accessibilityAttributes'] = accessibilityAttributesVal;
    }
    if (textVal !== undefined) {
      (elementRef.value as any)['text'] = textVal;
    }
    if (showOverflowTextVal !== undefined) {
      (elementRef.value as any)['showOverflowText'] = showOverflowTextVal;
    }
    if (widthVal !== undefined) {
      (elementRef.value as any)['width'] = widthVal;
    }
    if (overflowPriorityVal !== undefined) {
      (elementRef.value as any)['overflowPriority'] = overflowPriorityVal;
    }
    if (preventOverflowClosingVal !== undefined) {
      (elementRef.value as any)['preventOverflowClosing'] = preventOverflowClosingVal;
    }
  }
});
</script>

<template>
  <ui5-toolbar-button
    ref="elementRef"
    v-on="$attrs"
    @click="(event: CustomEvent) => emit('click', event)"
  >
    <slot />
  </ui5-toolbar-button>
</template>
