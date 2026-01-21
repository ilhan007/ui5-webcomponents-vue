<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Table.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5TableProps {
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;
  noDataText?: string | undefined;
  overflowMode?: "Scroll" | "Popin";
  loading?: boolean;
  loadingDelay?: number;
  rowActionCount?: number;
  alternateRowColors?: boolean;

  'onRow-click'?: (event: CustomEvent) => void;
  'onMove-over'?: (event: CustomEvent) => void;
  'onMove'?: (event: CustomEvent) => void;
  'onRow-action-click'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5TableProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'row-click': [event: CustomEvent];
  'move-over': [event: CustomEvent];
  'move': [event: CustomEvent];
  'row-action-click': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;
  const noDataTextVal = props.noDataText;
  const overflowModeVal = props.overflowMode;
  const loadingVal = props.loading;
  const loadingDelayVal = props.loadingDelay;
  const rowActionCountVal = props.rowActionCount;
  const alternateRowColorsVal = props.alternateRowColors;

  if (elementRef.value) {
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (accessibleNameRefVal !== undefined) {
      (elementRef.value as any)['accessibleNameRef'] = accessibleNameRefVal;
    }
    if (noDataTextVal !== undefined) {
      (elementRef.value as any)['noDataText'] = noDataTextVal;
    }
    if (overflowModeVal !== undefined) {
      (elementRef.value as any)['overflowMode'] = overflowModeVal;
    }
    if (loadingVal !== undefined) {
      (elementRef.value as any)['loading'] = loadingVal;
    }
    if (loadingDelayVal !== undefined) {
      (elementRef.value as any)['loadingDelay'] = loadingDelayVal;
    }
    if (rowActionCountVal !== undefined) {
      (elementRef.value as any)['rowActionCount'] = rowActionCountVal;
    }
    if (alternateRowColorsVal !== undefined) {
      (elementRef.value as any)['alternateRowColors'] = alternateRowColorsVal;
    }
  }
});
</script>

<template>
  <ui5-table
    ref="elementRef"
    v-on="$attrs"
    @row-click="(event: CustomEvent) => emit('row-click', event)"
    @move-over="(event: CustomEvent) => emit('move-over', event)"
    @move="(event: CustomEvent) => emit('move', event)"
    @row-action-click="(event: CustomEvent) => emit('row-action-click', event)"
  >
    <template v-if="$slots.headerRow">
      <div slot="headerRow" style="display: contents;">
        <slot name="headerRow" />
      </div>
    </template>
    <template v-if="$slots.noData">
      <div slot="noData" style="display: contents;">
        <slot name="noData" />
      </div>
    </template>
    <template v-if="$slots.features">
      <div slot="features" style="display: contents;">
        <slot name="features" />
      </div>
    </template>
    <slot />
  </ui5-table>
</template>
