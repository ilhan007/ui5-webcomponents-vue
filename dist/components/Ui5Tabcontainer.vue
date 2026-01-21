<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/TabContainer.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5TabcontainerProps {
  collapsed?: boolean;
  tabLayout?: "Standard" | "Inline";
  overflowMode?: "End" | "StartAndEnd";
  headerBackgroundDesign?: "Transparent" | "Solid" | "Translucent";
  contentBackgroundDesign?: "Transparent" | "Solid" | "Translucent";
  noAutoSelection?: boolean;
  allItems?: any;

  'onTab-select'?: (event: CustomEvent) => void;
  'onMove-over'?: (event: CustomEvent) => void;
  'onMove'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5TabcontainerProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'tab-select': [event: CustomEvent];
  'move-over': [event: CustomEvent];
  'move': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const collapsedVal = props.collapsed;
  const tabLayoutVal = props.tabLayout;
  const overflowModeVal = props.overflowMode;
  const headerBackgroundDesignVal = props.headerBackgroundDesign;
  const contentBackgroundDesignVal = props.contentBackgroundDesign;
  const noAutoSelectionVal = props.noAutoSelection;
  const allItemsVal = props.allItems;

  if (elementRef.value) {
    if (collapsedVal !== undefined) {
      (elementRef.value as any)['collapsed'] = collapsedVal;
    }
    if (tabLayoutVal !== undefined) {
      (elementRef.value as any)['tabLayout'] = tabLayoutVal;
    }
    if (overflowModeVal !== undefined) {
      (elementRef.value as any)['overflowMode'] = overflowModeVal;
    }
    if (headerBackgroundDesignVal !== undefined) {
      (elementRef.value as any)['headerBackgroundDesign'] = headerBackgroundDesignVal;
    }
    if (contentBackgroundDesignVal !== undefined) {
      (elementRef.value as any)['contentBackgroundDesign'] = contentBackgroundDesignVal;
    }
    if (noAutoSelectionVal !== undefined) {
      (elementRef.value as any)['noAutoSelection'] = noAutoSelectionVal;
    }
    if (allItemsVal !== undefined) {
      (elementRef.value as any)['allItems'] = allItemsVal;
    }
  }
});
</script>

<template>
  <ui5-tabcontainer
    ref="elementRef"
    v-on="$attrs"
    @tab-select="(event: CustomEvent) => emit('tab-select', event)"
    @move-over="(event: CustomEvent) => emit('move-over', event)"
    @move="(event: CustomEvent) => emit('move', event)"
  >
    <template v-if="$slots.overflowButton">
      <div slot="overflowButton" style="display: contents;">
        <slot name="overflowButton" />
      </div>
    </template>
    <template v-if="$slots.startOverflowButton">
      <div slot="startOverflowButton" style="display: contents;">
        <slot name="startOverflowButton" />
      </div>
    </template>
    <slot />
  </ui5-tabcontainer>
</template>
