<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/FlexibleColumnLayout.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5FlexibleColumnLayoutProps {
  layout?: any;
  disableResizing?: boolean;
  accessibilityAttributes?: any;
  layoutsConfiguration?: any;
  columnLayout?: any;
  startColumnVisible?: any;
  midColumnVisible?: any;
  endColumnVisible?: any;
  visibleColumns?: any;

  'onLayout-change'?: (event: CustomEvent) => void;
  'onLayout-configuration-change'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5FlexibleColumnLayoutProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'layout-change': [event: CustomEvent];
  'layout-configuration-change': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const layoutVal = props.layout;
  const disableResizingVal = props.disableResizing;
  const accessibilityAttributesVal = props.accessibilityAttributes;
  const layoutsConfigurationVal = props.layoutsConfiguration;
  const columnLayoutVal = props.columnLayout;
  const startColumnVisibleVal = props.startColumnVisible;
  const midColumnVisibleVal = props.midColumnVisible;
  const endColumnVisibleVal = props.endColumnVisible;
  const visibleColumnsVal = props.visibleColumns;

  if (elementRef.value) {
    if (layoutVal !== undefined) {
      (elementRef.value as any)['layout'] = layoutVal;
    }
    if (disableResizingVal !== undefined) {
      (elementRef.value as any)['disableResizing'] = disableResizingVal;
    }
    if (accessibilityAttributesVal !== undefined) {
      (elementRef.value as any)['accessibilityAttributes'] = accessibilityAttributesVal;
    }
    if (layoutsConfigurationVal !== undefined) {
      (elementRef.value as any)['layoutsConfiguration'] = layoutsConfigurationVal;
    }
    if (columnLayoutVal !== undefined) {
      (elementRef.value as any)['columnLayout'] = columnLayoutVal;
    }
    if (startColumnVisibleVal !== undefined) {
      (elementRef.value as any)['startColumnVisible'] = startColumnVisibleVal;
    }
    if (midColumnVisibleVal !== undefined) {
      (elementRef.value as any)['midColumnVisible'] = midColumnVisibleVal;
    }
    if (endColumnVisibleVal !== undefined) {
      (elementRef.value as any)['endColumnVisible'] = endColumnVisibleVal;
    }
    if (visibleColumnsVal !== undefined) {
      (elementRef.value as any)['visibleColumns'] = visibleColumnsVal;
    }
  }
});
</script>

<template>
  <ui5-flexible-column-layout
    ref="elementRef"
    v-on="$attrs"
    @layout-change="(event: CustomEvent) => emit('layout-change', event)"
    @layout-configuration-change="(event: CustomEvent) => emit('layout-configuration-change', event)"
  >
    <template v-if="$slots.startColumn">
      <div slot="startColumn" style="display: contents;">
        <slot name="startColumn" />
      </div>
    </template>
    <template v-if="$slots.midColumn">
      <div slot="midColumn" style="display: contents;">
        <slot name="midColumn" />
      </div>
    </template>
    <template v-if="$slots.endColumn">
      <div slot="endColumn" style="display: contents;">
        <slot name="endColumn" />
      </div>
    </template>
    <slot />
  </ui5-flexible-column-layout>
</template>
