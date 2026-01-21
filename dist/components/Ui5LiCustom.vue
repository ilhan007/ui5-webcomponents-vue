<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/ListItemCustom.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5LiCustomProps {
  movable?: boolean;
  accessibleName?: string | undefined;
  type?: "Navigation" | "Inactive" | "Active" | "Detail";
  accessibilityAttributes?: any;
  navigated?: boolean;
  tooltip?: string | undefined;
  highlight?: "None" | "Positive" | "Negative" | "Critical" | "Information";
  selected?: boolean;

  'onDetail-click'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5LiCustomProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'detail-click': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const movableVal = props.movable;
  const accessibleNameVal = props.accessibleName;
  const typeVal = props.type;
  const accessibilityAttributesVal = props.accessibilityAttributes;
  const navigatedVal = props.navigated;
  const tooltipVal = props.tooltip;
  const highlightVal = props.highlight;
  const selectedVal = props.selected;

  if (elementRef.value) {
    if (movableVal !== undefined) {
      (elementRef.value as any)['movable'] = movableVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (typeVal !== undefined) {
      (elementRef.value as any)['type'] = typeVal;
    }
    if (accessibilityAttributesVal !== undefined) {
      (elementRef.value as any)['accessibilityAttributes'] = accessibilityAttributesVal;
    }
    if (navigatedVal !== undefined) {
      (elementRef.value as any)['navigated'] = navigatedVal;
    }
    if (tooltipVal !== undefined) {
      (elementRef.value as any)['tooltip'] = tooltipVal;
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
  <ui5-li-custom
    ref="elementRef"
    v-on="$attrs"
    @detail-click="(event: CustomEvent) => emit('detail-click', event)"
  >
    <template v-if="$slots.deleteButton">
      <div slot="deleteButton" style="display: contents;">
        <slot name="deleteButton" />
      </div>
    </template>
    <slot />
  </ui5-li-custom>
</template>
