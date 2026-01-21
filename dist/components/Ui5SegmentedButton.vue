<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/SegmentedButton.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5SegmentedButtonProps {
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;
  accessibleDescription?: string | undefined;
  accessibleDescriptionRef?: string | undefined;
  selectionMode?: "Single" | "Multiple";
  itemsFitContent?: boolean;
  selectedItems?: any;

  'onSelection-change'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5SegmentedButtonProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'selection-change': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;
  const accessibleDescriptionVal = props.accessibleDescription;
  const accessibleDescriptionRefVal = props.accessibleDescriptionRef;
  const selectionModeVal = props.selectionMode;
  const itemsFitContentVal = props.itemsFitContent;
  const selectedItemsVal = props.selectedItems;

  if (elementRef.value) {
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (accessibleNameRefVal !== undefined) {
      (elementRef.value as any)['accessibleNameRef'] = accessibleNameRefVal;
    }
    if (accessibleDescriptionVal !== undefined) {
      (elementRef.value as any)['accessibleDescription'] = accessibleDescriptionVal;
    }
    if (accessibleDescriptionRefVal !== undefined) {
      (elementRef.value as any)['accessibleDescriptionRef'] = accessibleDescriptionRefVal;
    }
    if (selectionModeVal !== undefined) {
      (elementRef.value as any)['selectionMode'] = selectionModeVal;
    }
    if (itemsFitContentVal !== undefined) {
      (elementRef.value as any)['itemsFitContent'] = itemsFitContentVal;
    }
    if (selectedItemsVal !== undefined) {
      (elementRef.value as any)['selectedItems'] = selectedItemsVal;
    }
  }
});
</script>

<template>
  <ui5-segmented-button
    ref="elementRef"
    v-on="$attrs"
    @selection-change="(event: CustomEvent) => emit('selection-change', event)"
  >
    <slot />
  </ui5-segmented-button>
</template>
