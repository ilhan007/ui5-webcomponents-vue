<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Link.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5LinkProps {
  disabled?: boolean;
  tooltip?: string | undefined;
  href?: string | undefined;
  target?: string | undefined;
  design?: "Default" | "Emphasized" | "Subtle";
  interactiveAreaSize?: "Normal" | "Large";
  wrappingType?: "None" | "Normal";
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;
  accessibleRole?: "Button" | "Link";
  accessibilityAttributes?: any;
  accessibleDescription?: string | undefined;
  icon?: string | undefined;
  endIcon?: string | undefined;

  'onClick'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5LinkProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'click': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const disabledVal = props.disabled;
  const tooltipVal = props.tooltip;
  const hrefVal = props.href;
  const targetVal = props.target;
  const designVal = props.design;
  const interactiveAreaSizeVal = props.interactiveAreaSize;
  const wrappingTypeVal = props.wrappingType;
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;
  const accessibleRoleVal = props.accessibleRole;
  const accessibilityAttributesVal = props.accessibilityAttributes;
  const accessibleDescriptionVal = props.accessibleDescription;
  const iconVal = props.icon;
  const endIconVal = props.endIcon;

  if (elementRef.value) {
    if (disabledVal !== undefined) {
      (elementRef.value as any)['disabled'] = disabledVal;
    }
    if (tooltipVal !== undefined) {
      (elementRef.value as any)['tooltip'] = tooltipVal;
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
    if (interactiveAreaSizeVal !== undefined) {
      (elementRef.value as any)['interactiveAreaSize'] = interactiveAreaSizeVal;
    }
    if (wrappingTypeVal !== undefined) {
      (elementRef.value as any)['wrappingType'] = wrappingTypeVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (accessibleNameRefVal !== undefined) {
      (elementRef.value as any)['accessibleNameRef'] = accessibleNameRefVal;
    }
    if (accessibleRoleVal !== undefined) {
      (elementRef.value as any)['accessibleRole'] = accessibleRoleVal;
    }
    if (accessibilityAttributesVal !== undefined) {
      (elementRef.value as any)['accessibilityAttributes'] = accessibilityAttributesVal;
    }
    if (accessibleDescriptionVal !== undefined) {
      (elementRef.value as any)['accessibleDescription'] = accessibleDescriptionVal;
    }
    if (iconVal !== undefined) {
      (elementRef.value as any)['icon'] = iconVal;
    }
    if (endIconVal !== undefined) {
      (elementRef.value as any)['endIcon'] = endIconVal;
    }
  }
});
</script>

<template>
  <ui5-link
    ref="elementRef"
    v-on="$attrs"
    @click="(event: CustomEvent) => emit('click', event)"
  >
    <slot />
  </ui5-link>
</template>
