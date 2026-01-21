<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/ToggleButton.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5ToggleButtonProps {
  pressed?: boolean;
  design?: "Transparent" | "Default" | "Positive" | "Negative" | "Emphasized" | "Attention";
  disabled?: boolean;
  icon?: string | undefined;
  endIcon?: string | undefined;
  submits?: boolean;
  tooltip?: string | undefined;
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;
  accessibilityAttributes?: any;
  accessibleDescription?: string | undefined;
  type?: "Button" | "Submit" | "Reset";
  accessibleRole?: "Button" | "Link";
  loading?: boolean;
  loadingDelay?: number;

  'onClick'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5ToggleButtonProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'click': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const pressedVal = props.pressed;
  const designVal = props.design;
  const disabledVal = props.disabled;
  const iconVal = props.icon;
  const endIconVal = props.endIcon;
  const submitsVal = props.submits;
  const tooltipVal = props.tooltip;
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;
  const accessibilityAttributesVal = props.accessibilityAttributes;
  const accessibleDescriptionVal = props.accessibleDescription;
  const typeVal = props.type;
  const accessibleRoleVal = props.accessibleRole;
  const loadingVal = props.loading;
  const loadingDelayVal = props.loadingDelay;

  if (elementRef.value) {
    if (pressedVal !== undefined) {
      (elementRef.value as any)['pressed'] = pressedVal;
    }
    if (designVal !== undefined) {
      (elementRef.value as any)['design'] = designVal;
    }
    if (disabledVal !== undefined) {
      (elementRef.value as any)['disabled'] = disabledVal;
    }
    if (iconVal !== undefined) {
      (elementRef.value as any)['icon'] = iconVal;
    }
    if (endIconVal !== undefined) {
      (elementRef.value as any)['endIcon'] = endIconVal;
    }
    if (submitsVal !== undefined) {
      (elementRef.value as any)['submits'] = submitsVal;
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
    if (accessibleDescriptionVal !== undefined) {
      (elementRef.value as any)['accessibleDescription'] = accessibleDescriptionVal;
    }
    if (typeVal !== undefined) {
      (elementRef.value as any)['type'] = typeVal;
    }
    if (accessibleRoleVal !== undefined) {
      (elementRef.value as any)['accessibleRole'] = accessibleRoleVal;
    }
    if (loadingVal !== undefined) {
      (elementRef.value as any)['loading'] = loadingVal;
    }
    if (loadingDelayVal !== undefined) {
      (elementRef.value as any)['loadingDelay'] = loadingDelayVal;
    }
  }
});
</script>

<template>
  <ui5-toggle-button
    ref="elementRef"
    v-on="$attrs"
    @click="(event: CustomEvent) => emit('click', event)"
  >
    <template v-if="$slots.badge">
      <div slot="badge" style="display: contents;">
        <slot name="badge" />
      </div>
    </template>
    <slot />
  </ui5-toggle-button>
</template>
