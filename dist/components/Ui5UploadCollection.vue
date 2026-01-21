<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/UploadCollection.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5UploadCollectionProps {
  selectionMode?: "None" | "Single" | "SingleStart" | "SingleEnd" | "SingleAuto" | "Multiple";
  noDataDescription?: string | undefined;
  noDataText?: string | undefined;
  noDataHeaderLevel?: "H1" | "H2" | "H3" | "H4" | "H5" | "H6";
  hideDragOverlay?: boolean;
  accessibleName?: string | undefined;

  'onItem-delete'?: (event: CustomEvent) => void;
  'onSelection-change'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5UploadCollectionProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'item-delete': [event: CustomEvent];
  'selection-change': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const selectionModeVal = props.selectionMode;
  const noDataDescriptionVal = props.noDataDescription;
  const noDataTextVal = props.noDataText;
  const noDataHeaderLevelVal = props.noDataHeaderLevel;
  const hideDragOverlayVal = props.hideDragOverlay;
  const accessibleNameVal = props.accessibleName;

  if (elementRef.value) {
    if (selectionModeVal !== undefined) {
      (elementRef.value as any)['selectionMode'] = selectionModeVal;
    }
    if (noDataDescriptionVal !== undefined) {
      (elementRef.value as any)['noDataDescription'] = noDataDescriptionVal;
    }
    if (noDataTextVal !== undefined) {
      (elementRef.value as any)['noDataText'] = noDataTextVal;
    }
    if (noDataHeaderLevelVal !== undefined) {
      (elementRef.value as any)['noDataHeaderLevel'] = noDataHeaderLevelVal;
    }
    if (hideDragOverlayVal !== undefined) {
      (elementRef.value as any)['hideDragOverlay'] = hideDragOverlayVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
  }
});
</script>

<template>
  <ui5-upload-collection
    ref="elementRef"
    v-on="$attrs"
    @item-delete="(event: CustomEvent) => emit('item-delete', event)"
    @selection-change="(event: CustomEvent) => emit('selection-change', event)"
  >
    <template v-if="$slots.header">
      <div slot="header" style="display: contents;">
        <slot name="header" />
      </div>
    </template>
    <slot />
  </ui5-upload-collection>
</template>
