<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/SplitButton.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5SplitButtonProps {
  icon?: string | undefined;
  activeArrowButton?: boolean;
  design?: "Transparent" | "Default" | "Positive" | "Negative" | "Emphasized" | "Attention";
  disabled?: boolean;
  accessibleName?: string | undefined;
  accessibilityAttributes?: any;

  'onClick'?: (event: CustomEvent) => void;
  'onArrow-click'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5SplitButtonProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'click': [event: CustomEvent];
  'arrow-click': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const iconVal = props.icon;
  const activeArrowButtonVal = props.activeArrowButton;
  const designVal = props.design;
  const disabledVal = props.disabled;
  const accessibleNameVal = props.accessibleName;
  const accessibilityAttributesVal = props.accessibilityAttributes;

  if (elementRef.value) {
    if (iconVal !== undefined) {
      (elementRef.value as any)['icon'] = iconVal;
    }
    if (activeArrowButtonVal !== undefined) {
      (elementRef.value as any)['activeArrowButton'] = activeArrowButtonVal;
    }
    if (designVal !== undefined) {
      (elementRef.value as any)['design'] = designVal;
    }
    if (disabledVal !== undefined) {
      (elementRef.value as any)['disabled'] = disabledVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (accessibilityAttributesVal !== undefined) {
      (elementRef.value as any)['accessibilityAttributes'] = accessibilityAttributesVal;
    }
  }
});
</script>

<template>
  <ui5-split-button
    ref="elementRef"
    v-on="$attrs"
    @click="(event: CustomEvent) => emit('click', event)"
    @arrow-click="(event: CustomEvent) => emit('arrow-click', event)"
  >
    <slot />
  </ui5-split-button>
</template>
