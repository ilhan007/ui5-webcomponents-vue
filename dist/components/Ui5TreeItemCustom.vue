<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/TreeItemCustom.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5TreeItemCustomProps {
  hideSelectionElement?: boolean;
  icon?: string | undefined;
  expanded?: boolean;
  movable?: boolean;
  indeterminate?: boolean;
  hasChildren?: boolean;
  additionalTextState?: "None" | "Positive" | "Negative" | "Critical" | "Information";
  accessibleName?: string | undefined;
  type?: "Navigation" | "Inactive" | "Active" | "Detail";
  accessibilityAttributes?: any;
  navigated?: boolean;
  tooltip?: string | undefined;
  highlight?: "None" | "Positive" | "Negative" | "Critical" | "Information";
  selected?: boolean;

  'onDetail-click'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5TreeItemCustomProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'detail-click': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const hideSelectionElementVal = props.hideSelectionElement;
  const iconVal = props.icon;
  const expandedVal = props.expanded;
  const movableVal = props.movable;
  const indeterminateVal = props.indeterminate;
  const hasChildrenVal = props.hasChildren;
  const additionalTextStateVal = props.additionalTextState;
  const accessibleNameVal = props.accessibleName;
  const typeVal = props.type;
  const accessibilityAttributesVal = props.accessibilityAttributes;
  const navigatedVal = props.navigated;
  const tooltipVal = props.tooltip;
  const highlightVal = props.highlight;
  const selectedVal = props.selected;

  if (elementRef.value) {
    if (hideSelectionElementVal !== undefined) {
      (elementRef.value as any)['hideSelectionElement'] = hideSelectionElementVal;
    }
    if (iconVal !== undefined) {
      (elementRef.value as any)['icon'] = iconVal;
    }
    if (expandedVal !== undefined) {
      (elementRef.value as any)['expanded'] = expandedVal;
    }
    if (movableVal !== undefined) {
      (elementRef.value as any)['movable'] = movableVal;
    }
    if (indeterminateVal !== undefined) {
      (elementRef.value as any)['indeterminate'] = indeterminateVal;
    }
    if (hasChildrenVal !== undefined) {
      (elementRef.value as any)['hasChildren'] = hasChildrenVal;
    }
    if (additionalTextStateVal !== undefined) {
      (elementRef.value as any)['additionalTextState'] = additionalTextStateVal;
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
  <ui5-tree-item-custom
    ref="elementRef"
    v-on="$attrs"
    @detail-click="(event: CustomEvent) => emit('detail-click', event)"
  >
    <template v-if="$slots.content">
      <div slot="content" style="display: contents;">
        <slot name="content" />
      </div>
    </template>
    <template v-if="$slots.image">
      <div slot="image" style="display: contents;">
        <slot name="image" />
      </div>
    </template>
    <template v-if="$slots.deleteButton">
      <div slot="deleteButton" style="display: contents;">
        <slot name="deleteButton" />
      </div>
    </template>
    <slot />
  </ui5-tree-item-custom>
</template>
