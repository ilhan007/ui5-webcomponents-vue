<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/ListItemStandard.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5LiProps {
  text?: string | undefined;
  description?: string | undefined;
  icon?: string | undefined;
  iconEnd?: boolean;
  additionalText?: string | undefined;
  additionalTextState?: "None" | "Positive" | "Negative" | "Critical" | "Information";
  movable?: boolean;
  accessibleName?: string | undefined;
  wrappingType?: "None" | "Normal";
  type?: "Navigation" | "Inactive" | "Active" | "Detail";
  accessibilityAttributes?: any;
  navigated?: boolean;
  tooltip?: string | undefined;
  highlight?: "None" | "Positive" | "Negative" | "Critical" | "Information";
  selected?: boolean;

  'onDetail-click'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5LiProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'detail-click': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const textVal = props.text;
  const descriptionVal = props.description;
  const iconVal = props.icon;
  const iconEndVal = props.iconEnd;
  const additionalTextVal = props.additionalText;
  const additionalTextStateVal = props.additionalTextState;
  const movableVal = props.movable;
  const accessibleNameVal = props.accessibleName;
  const wrappingTypeVal = props.wrappingType;
  const typeVal = props.type;
  const accessibilityAttributesVal = props.accessibilityAttributes;
  const navigatedVal = props.navigated;
  const tooltipVal = props.tooltip;
  const highlightVal = props.highlight;
  const selectedVal = props.selected;

  if (elementRef.value) {
    if (textVal !== undefined) {
      (elementRef.value as any)['text'] = textVal;
    }
    if (descriptionVal !== undefined) {
      (elementRef.value as any)['description'] = descriptionVal;
    }
    if (iconVal !== undefined) {
      (elementRef.value as any)['icon'] = iconVal;
    }
    if (iconEndVal !== undefined) {
      (elementRef.value as any)['iconEnd'] = iconEndVal;
    }
    if (additionalTextVal !== undefined) {
      (elementRef.value as any)['additionalText'] = additionalTextVal;
    }
    if (additionalTextStateVal !== undefined) {
      (elementRef.value as any)['additionalTextState'] = additionalTextStateVal;
    }
    if (movableVal !== undefined) {
      (elementRef.value as any)['movable'] = movableVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (wrappingTypeVal !== undefined) {
      (elementRef.value as any)['wrappingType'] = wrappingTypeVal;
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
  <ui5-li
    ref="elementRef"
    v-on="$attrs"
    @detail-click="(event: CustomEvent) => emit('detail-click', event)"
  >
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
  </ui5-li>
</template>
