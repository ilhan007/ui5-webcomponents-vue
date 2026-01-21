<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Tree.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5TreeProps {
  selectionMode?: "None" | "Single" | "Multiple" | "SingleStart" | "SingleEnd" | "SingleAuto" | "Delete" | undefined;
  noDataText?: string | undefined;
  headerText?: string | undefined;
  footerText?: string | undefined;
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;
  accessibleDescription?: string | undefined;
  accessibleDescriptionRef?: string | undefined;

  'onItem-toggle'?: (event: CustomEvent) => void;
  'onItem-mouseover'?: (event: CustomEvent) => void;
  'onItem-mouseout'?: (event: CustomEvent) => void;
  'onItem-click'?: (event: CustomEvent) => void;
  'onItem-delete'?: (event: CustomEvent) => void;
  'onSelection-change'?: (event: CustomEvent) => void;
  'onMove'?: (event: CustomEvent) => void;
  'onMove-over'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5TreeProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'item-toggle': [event: CustomEvent];
  'item-mouseover': [event: CustomEvent];
  'item-mouseout': [event: CustomEvent];
  'item-click': [event: CustomEvent];
  'item-delete': [event: CustomEvent];
  'selection-change': [event: CustomEvent];
  'move': [event: CustomEvent];
  'move-over': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const selectionModeVal = props.selectionMode;
  const noDataTextVal = props.noDataText;
  const headerTextVal = props.headerText;
  const footerTextVal = props.footerText;
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;
  const accessibleDescriptionVal = props.accessibleDescription;
  const accessibleDescriptionRefVal = props.accessibleDescriptionRef;

  if (elementRef.value) {
    if (selectionModeVal !== undefined) {
      (elementRef.value as any)['selectionMode'] = selectionModeVal;
    }
    if (noDataTextVal !== undefined) {
      (elementRef.value as any)['noDataText'] = noDataTextVal;
    }
    if (headerTextVal !== undefined) {
      (elementRef.value as any)['headerText'] = headerTextVal;
    }
    if (footerTextVal !== undefined) {
      (elementRef.value as any)['footerText'] = footerTextVal;
    }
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
  }
});
</script>

<template>
  <ui5-tree
    ref="elementRef"
    v-on="$attrs"
    @item-toggle="(event: CustomEvent) => emit('item-toggle', event)"
    @item-mouseover="(event: CustomEvent) => emit('item-mouseover', event)"
    @item-mouseout="(event: CustomEvent) => emit('item-mouseout', event)"
    @item-click="(event: CustomEvent) => emit('item-click', event)"
    @item-delete="(event: CustomEvent) => emit('item-delete', event)"
    @selection-change="(event: CustomEvent) => emit('selection-change', event)"
    @move="(event: CustomEvent) => emit('move', event)"
    @move-over="(event: CustomEvent) => emit('move-over', event)"
  >
    <template v-if="$slots.header">
      <div slot="header" style="display: contents;">
        <slot name="header" />
      </div>
    </template>
    <slot />
  </ui5-tree>
</template>
