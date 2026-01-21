<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/MenuItem.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5MenuItemProps {
  text?: string | undefined;
  additionalText?: string | undefined;
  icon?: string | undefined;
  disabled?: boolean;
  loading?: boolean;
  loadingDelay?: number;
  accessibleName?: string | undefined;
  tooltip?: string | undefined;
  checked?: boolean;
  accessibilityAttributes?: any;
  type?: "Navigation" | "Inactive" | "Active" | "Detail";
  navigated?: boolean;
  highlight?: "None" | "Positive" | "Negative" | "Critical" | "Information";
  selected?: boolean;

  'onBefore-open'?: (event: CustomEvent) => void;
  'onOpen'?: (event: CustomEvent) => void;
  'onBefore-close'?: (event: CustomEvent) => void;
  'onClose'?: (event: CustomEvent) => void;
  'onCheck'?: (event: CustomEvent) => void;
  'onDetail-click'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5MenuItemProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'before-open': [event: CustomEvent];
  'open': [event: CustomEvent];
  'before-close': [event: CustomEvent];
  'close': [event: CustomEvent];
  'check': [event: CustomEvent];
  'detail-click': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const textVal = props.text;
  const additionalTextVal = props.additionalText;
  const iconVal = props.icon;
  const disabledVal = props.disabled;
  const loadingVal = props.loading;
  const loadingDelayVal = props.loadingDelay;
  const accessibleNameVal = props.accessibleName;
  const tooltipVal = props.tooltip;
  const checkedVal = props.checked;
  const accessibilityAttributesVal = props.accessibilityAttributes;
  const typeVal = props.type;
  const navigatedVal = props.navigated;
  const highlightVal = props.highlight;
  const selectedVal = props.selected;

  if (elementRef.value) {
    if (textVal !== undefined) {
      (elementRef.value as any)['text'] = textVal;
    }
    if (additionalTextVal !== undefined) {
      (elementRef.value as any)['additionalText'] = additionalTextVal;
    }
    if (iconVal !== undefined) {
      (elementRef.value as any)['icon'] = iconVal;
    }
    if (disabledVal !== undefined) {
      (elementRef.value as any)['disabled'] = disabledVal;
    }
    if (loadingVal !== undefined) {
      (elementRef.value as any)['loading'] = loadingVal;
    }
    if (loadingDelayVal !== undefined) {
      (elementRef.value as any)['loadingDelay'] = loadingDelayVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (tooltipVal !== undefined) {
      (elementRef.value as any)['tooltip'] = tooltipVal;
    }
    if (checkedVal !== undefined) {
      (elementRef.value as any)['checked'] = checkedVal;
    }
    if (accessibilityAttributesVal !== undefined) {
      (elementRef.value as any)['accessibilityAttributes'] = accessibilityAttributesVal;
    }
    if (typeVal !== undefined) {
      (elementRef.value as any)['type'] = typeVal;
    }
    if (navigatedVal !== undefined) {
      (elementRef.value as any)['navigated'] = navigatedVal;
    }
    if (highlightVal !== undefined) {
      (elementRef.value as any)['highlight'] = highlightVal;
    }
    if (selectedVal !== undefined) {
      (elementRef.value as any)['selected'] = selectedVal;
    }
  }
});
</script>

<template>
  <ui5-menu-item
    ref="elementRef"
    v-on="$attrs"
    @before-open="(event: CustomEvent) => emit('before-open', event)"
    @open="(event: CustomEvent) => emit('open', event)"
    @before-close="(event: CustomEvent) => emit('before-close', event)"
    @close="(event: CustomEvent) => emit('close', event)"
    @check="(event: CustomEvent) => emit('check', event)"
    @detail-click="(event: CustomEvent) => emit('detail-click', event)"
  >
    <template v-if="$slots.endContent">
      <div slot="endContent" style="display: contents;">
        <slot name="endContent" />
      </div>
    </template>
    <template v-if="$slots.deleteButton">
      <div slot="deleteButton" style="display: contents;">
        <slot name="deleteButton" />
      </div>
    </template>
    <slot />
  </ui5-menu-item>
</template>
