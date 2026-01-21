<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/List.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5ListProps {
  headerText?: string | undefined;
  footerText?: string | undefined;
  indent?: boolean;
  selectionMode?: "None" | "Single" | "Multiple" | "SingleStart" | "SingleEnd" | "SingleAuto" | "Delete";
  noDataText?: string | undefined;
  separators?: "None" | "All" | "Inner";
  growing?: "None" | "Button" | "Scroll";
  growingButtonText?: string | undefined;
  loading?: boolean;
  loadingDelay?: number;
  accessibleName?: string | undefined;
  accessibilityAttributes?: any;
  accessibleNameRef?: string | undefined;
  accessibleDescription?: string | undefined;
  accessibleDescriptionRef?: string | undefined;
  accessibleRole?: "List" | "Menu" | "Tree" | "ListBox";
  listItems?: any;

  'onItem-click'?: (event: CustomEvent) => void;
  'onItem-close'?: (event: CustomEvent) => void;
  'onItem-toggle'?: (event: CustomEvent) => void;
  'onItem-delete'?: (event: CustomEvent) => void;
  'onSelection-change'?: (event: CustomEvent) => void;
  'onLoad-more'?: (event: CustomEvent) => void;
  'onMove-over'?: (event: CustomEvent) => void;
  'onMove'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5ListProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'item-click': [event: CustomEvent];
  'item-close': [event: CustomEvent];
  'item-toggle': [event: CustomEvent];
  'item-delete': [event: CustomEvent];
  'selection-change': [event: CustomEvent];
  'load-more': [event: CustomEvent];
  'move-over': [event: CustomEvent];
  'move': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const headerTextVal = props.headerText;
  const footerTextVal = props.footerText;
  const indentVal = props.indent;
  const selectionModeVal = props.selectionMode;
  const noDataTextVal = props.noDataText;
  const separatorsVal = props.separators;
  const growingVal = props.growing;
  const growingButtonTextVal = props.growingButtonText;
  const loadingVal = props.loading;
  const loadingDelayVal = props.loadingDelay;
  const accessibleNameVal = props.accessibleName;
  const accessibilityAttributesVal = props.accessibilityAttributes;
  const accessibleNameRefVal = props.accessibleNameRef;
  const accessibleDescriptionVal = props.accessibleDescription;
  const accessibleDescriptionRefVal = props.accessibleDescriptionRef;
  const accessibleRoleVal = props.accessibleRole;
  const listItemsVal = props.listItems;

  if (elementRef.value) {
    if (headerTextVal !== undefined) {
      (elementRef.value as any)['headerText'] = headerTextVal;
    }
    if (footerTextVal !== undefined) {
      (elementRef.value as any)['footerText'] = footerTextVal;
    }
    if (indentVal !== undefined) {
      (elementRef.value as any)['indent'] = indentVal;
    }
    if (selectionModeVal !== undefined) {
      (elementRef.value as any)['selectionMode'] = selectionModeVal;
    }
    if (noDataTextVal !== undefined) {
      (elementRef.value as any)['noDataText'] = noDataTextVal;
    }
    if (separatorsVal !== undefined) {
      (elementRef.value as any)['separators'] = separatorsVal;
    }
    if (growingVal !== undefined) {
      (elementRef.value as any)['growing'] = growingVal;
    }
    if (growingButtonTextVal !== undefined) {
      (elementRef.value as any)['growingButtonText'] = growingButtonTextVal;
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
    if (accessibilityAttributesVal !== undefined) {
      (elementRef.value as any)['accessibilityAttributes'] = accessibilityAttributesVal;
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
    if (accessibleRoleVal !== undefined) {
      (elementRef.value as any)['accessibleRole'] = accessibleRoleVal;
    }
    if (listItemsVal !== undefined) {
      (elementRef.value as any)['listItems'] = listItemsVal;
    }
  }
});
</script>

<template>
  <ui5-list
    ref="elementRef"
    v-on="$attrs"
    @item-click="(event: CustomEvent) => emit('item-click', event)"
    @item-close="(event: CustomEvent) => emit('item-close', event)"
    @item-toggle="(event: CustomEvent) => emit('item-toggle', event)"
    @item-delete="(event: CustomEvent) => emit('item-delete', event)"
    @selection-change="(event: CustomEvent) => emit('selection-change', event)"
    @load-more="(event: CustomEvent) => emit('load-more', event)"
    @move-over="(event: CustomEvent) => emit('move-over', event)"
    @move="(event: CustomEvent) => emit('move', event)"
  >
    <template v-if="$slots.header">
      <div slot="header" style="display: contents;">
        <slot name="header" />
      </div>
    </template>
    <slot />
  </ui5-list>
</template>
