<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/SideNavigationItem.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5SideNavigationItemProps {
  expanded?: boolean;
  icon?: string | undefined;
  selected?: boolean;
  href?: string | undefined;
  target?: string | undefined;
  design?: "Default" | "Action";
  unselectable?: boolean;
  accessibilityAttributes?: any;
  text?: string | undefined;
  disabled?: boolean;
  tooltip?: string | undefined;

  'onClick'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5SideNavigationItemProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'click': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const expandedVal = props.expanded;
  const iconVal = props.icon;
  const selectedVal = props.selected;
  const hrefVal = props.href;
  const targetVal = props.target;
  const designVal = props.design;
  const unselectableVal = props.unselectable;
  const accessibilityAttributesVal = props.accessibilityAttributes;
  const textVal = props.text;
  const disabledVal = props.disabled;
  const tooltipVal = props.tooltip;

  if (elementRef.value) {
    if (expandedVal !== undefined) {
      (elementRef.value as any)['expanded'] = expandedVal;
    }
    if (iconVal !== undefined) {
      (elementRef.value as any)['icon'] = iconVal;
    }
    if (selectedVal !== undefined) {
      (elementRef.value as any)['selected'] = selectedVal;
    }
    if (hrefVal !== undefined) {
      (elementRef.value as any)['href'] = hrefVal;
    }
    if (targetVal !== undefined) {
      (elementRef.value as any)['target'] = targetVal;
    }
    if (designVal !== undefined) {
      (elementRef.value as any)['design'] = designVal;
    }
    if (unselectableVal !== undefined) {
      (elementRef.value as any)['unselectable'] = unselectableVal;
    }
    if (accessibilityAttributesVal !== undefined) {
      (elementRef.value as any)['accessibilityAttributes'] = accessibilityAttributesVal;
    }
    if (textVal !== undefined) {
      (elementRef.value as any)['text'] = textVal;
    }
    if (disabledVal !== undefined) {
      (elementRef.value as any)['disabled'] = disabledVal;
    }
    if (tooltipVal !== undefined) {
      (elementRef.value as any)['tooltip'] = tooltipVal;
    }
  }
});
</script>

<template>
  <ui5-side-navigation-item
    ref="elementRef"
    v-on="$attrs"
    @click="(event: CustomEvent) => emit('click', event)"
  >
    <slot />
  </ui5-side-navigation-item>
</template>
